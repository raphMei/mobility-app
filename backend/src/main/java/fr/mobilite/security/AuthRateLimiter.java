package fr.mobilite.security;

import io.github.bucket4j.Bucket;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.time.Duration;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Rate limiting en mémoire (bucket4j) pour les endpoints d'authentification,
 * par adresse IP cliente. Limite le brute-force et le credential-stuffing.
 *
 * <p>Note : stockage en mémoire — suffisant pour une instance unique. Pour un
 * déploiement multi-instances, passer sur un backend partagé (Redis/Hazelcast).
 */
@Component
public class AuthRateLimiter {

    private final ConcurrentHashMap<String, Bucket> loginBuckets = new ConcurrentHashMap<>();
    private final ConcurrentHashMap<String, Bucket> registerBuckets = new ConcurrentHashMap<>();

    private final long loginCapacity;
    private final Duration loginWindow;
    private final long registerCapacity;
    private final Duration registerWindow;

    public AuthRateLimiter(
            @Value("${app.rate-limit.login-capacity}") long loginCapacity,
            @Value("${app.rate-limit.login-window-minutes}") long loginWindowMin,
            @Value("${app.rate-limit.register-capacity}") long registerCapacity,
            @Value("${app.rate-limit.register-window-minutes}") long registerWindowMin) {
        this.loginCapacity = loginCapacity;
        this.loginWindow = Duration.ofMinutes(loginWindowMin);
        this.registerCapacity = registerCapacity;
        this.registerWindow = Duration.ofMinutes(registerWindowMin);
    }

    /** Consomme un jeton pour une tentative de connexion. @return true si autorisé. */
    public boolean allowLogin(String ip) {
        return loginBuckets
                .computeIfAbsent(ip, k -> newBucket(loginCapacity, loginWindow))
                .tryConsume(1);
    }

    /** Consomme un jeton pour une tentative d'inscription. @return true si autorisé. */
    public boolean allowRegister(String ip) {
        return registerBuckets
                .computeIfAbsent(ip, k -> newBucket(registerCapacity, registerWindow))
                .tryConsume(1);
    }

    private Bucket newBucket(long capacity, Duration window) {
        return Bucket.builder()
                .addLimit(limit -> limit.capacity(capacity).refillGreedy(capacity, window))
                .build();
    }

    /** IP cliente, en tenant compte d'un éventuel reverse-proxy (X-Forwarded-For). */
    public static String clientIp(HttpServletRequest request) {
        String xff = request.getHeader("X-Forwarded-For");
        if (xff != null && !xff.isBlank()) {
            return xff.split(",")[0].trim();
        }
        return request.getRemoteAddr();
    }
}
