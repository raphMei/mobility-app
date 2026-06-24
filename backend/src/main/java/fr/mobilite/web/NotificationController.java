package fr.mobilite.web;

import fr.mobilite.domain.AppUser;
import fr.mobilite.repo.UserRepo;
import fr.mobilite.service.NotificationSender;
import fr.mobilite.web.Dtos.PushSubscriptionRequest;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {

    private final UserRepo userRepo;
    private final NotificationSender sender;
    private final String vapidPublicKey;

    public NotificationController(UserRepo userRepo, NotificationSender sender,
                                  @Value("${app.vapid.public-key}") String vapidPublicKey) {
        this.userRepo = userRepo;
        this.sender = sender;
        this.vapidPublicKey = vapidPublicKey;
    }

    /** Clé publique VAPID — nécessaire au navigateur pour s'abonner (publique). */
    @GetMapping("/vapid-public-key")
    public Map<String, String> vapidPublicKey() {
        return Map.of("publicKey", vapidPublicKey);
    }

    @PostMapping("/subscribe")
    @Transactional
    public ResponseEntity<Void> subscribe(@AuthenticationPrincipal UUID userId,
                                          @RequestBody PushSubscriptionRequest req) {
        AppUser u = userRepo.findById(userId)
                .orElseThrow(() -> ApiException.notFound("Utilisateur introuvable."));
        u.setPushSubscription(req.subscription());
        userRepo.save(u);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/subscribe")
    @Transactional
    public ResponseEntity<Void> unsubscribe(@AuthenticationPrincipal UUID userId) {
        userRepo.findById(userId).ifPresent(u -> {
            u.setPushSubscription(null);
            userRepo.save(u);
        });
        return ResponseEntity.noContent().build();
    }

    /** Envoi d'un push de test à l'utilisateur courant. */
    @PostMapping("/test")
    public ResponseEntity<Map<String, Boolean>> test(@AuthenticationPrincipal UUID userId) {
        AppUser u = userRepo.findById(userId)
                .orElseThrow(() -> ApiException.notFound("Utilisateur introuvable."));
        boolean ok = sender.send(u.getPushSubscription(), "Mobilité Matin",
                "Notification de test ✅", "/");
        return ResponseEntity.ok(Map.of("sent", ok));
    }
}
