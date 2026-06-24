package fr.mobilite.service;

import fr.mobilite.domain.AppUser;
import fr.mobilite.domain.UserProfile;
import fr.mobilite.repo.ProfileRepo;
import fr.mobilite.repo.UserRepo;
import fr.mobilite.security.JwtService;
import fr.mobilite.web.ApiException;
import fr.mobilite.web.Dtos.*;
import fr.mobilite.web.Mappers;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
public class AuthService {

    private final UserRepo userRepo;
    private final ProfileRepo profileRepo;
    private final PasswordEncoder encoder;
    private final JwtService jwt;

    public AuthService(UserRepo userRepo, ProfileRepo profileRepo, PasswordEncoder encoder, JwtService jwt) {
        this.userRepo = userRepo;
        this.profileRepo = profileRepo;
        this.encoder = encoder;
        this.jwt = jwt;
    }

    @Transactional
    public AuthResponse register(RegisterRequest req) {
        if (userRepo.existsByEmail(req.email().toLowerCase())) {
            // Message volontairement générique pour ne pas révéler quels emails sont
            // déjà enregistrés (anti-énumération de comptes). La vraie correction
            // serait une vérification d'email avant activation du compte.
            throw ApiException.conflict("Inscription impossible. Vérifie tes informations ou connecte-toi.");
        }
        AppUser u = new AppUser();
        u.setEmail(req.email().toLowerCase());
        u.setPasswordHash(encoder.encode(req.password()));
        u.setName(req.name());
        u = userRepo.save(u);

        // profil vide créé d'emblée
        UserProfile p = new UserProfile();
        p.setUserId(u.getId());
        profileRepo.save(p);

        return tokens(u);
    }

    public AuthResponse login(LoginRequest req) {
        AppUser u = userRepo.findByEmail(req.email().toLowerCase())
                .orElseThrow(() -> ApiException.unauthorized("Email ou mot de passe incorrect."));
        if (!encoder.matches(req.password(), u.getPasswordHash())) {
            throw ApiException.unauthorized("Email ou mot de passe incorrect.");
        }
        return tokens(u);
    }

    public AuthResponse refresh(RefreshRequest req) {
        try {
            if (!jwt.isRefreshToken(req.refreshToken())) {
                throw ApiException.unauthorized("Token de rafraîchissement invalide.");
            }
            UUID userId = jwt.extractUserId(req.refreshToken());
            AppUser u = userRepo.findById(userId)
                    .orElseThrow(() -> ApiException.unauthorized("Utilisateur introuvable."));
            return tokens(u);
        } catch (ApiException e) {
            throw e;
        } catch (Exception e) {
            throw ApiException.unauthorized("Token de rafraîchissement invalide ou expiré.");
        }
    }

    private AuthResponse tokens(AppUser u) {
        String access = jwt.generateAccessToken(u.getId(), u.getEmail());
        String refresh = jwt.generateRefreshToken(u.getId(), u.getEmail());
        return new AuthResponse(access, refresh, Mappers.user(u));
    }
}
