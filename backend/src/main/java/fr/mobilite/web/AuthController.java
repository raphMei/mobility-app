package fr.mobilite.web;

import fr.mobilite.security.AuthRateLimiter;
import fr.mobilite.service.AuthService;
import fr.mobilite.web.Dtos.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;
    private final AuthRateLimiter rateLimiter;

    public AuthController(AuthService authService, AuthRateLimiter rateLimiter) {
        this.authService = authService;
        this.rateLimiter = rateLimiter;
    }

    @PostMapping("/register")
    public AuthResponse register(@Valid @RequestBody RegisterRequest req, HttpServletRequest http) {
        if (!rateLimiter.allowRegister(AuthRateLimiter.clientIp(http))) {
            throw ApiException.tooManyRequests("Trop de tentatives. Réessaie plus tard.");
        }
        return authService.register(req);
    }

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest req, HttpServletRequest http) {
        if (!rateLimiter.allowLogin(AuthRateLimiter.clientIp(http))) {
            throw ApiException.tooManyRequests("Trop de tentatives. Réessaie plus tard.");
        }
        return authService.login(req);
    }

    @PostMapping("/refresh")
    public AuthResponse refresh(@Valid @RequestBody RefreshRequest req) {
        return authService.refresh(req);
    }
}
