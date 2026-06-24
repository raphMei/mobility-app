package fr.mobilite.web;

import fr.mobilite.repo.UserRepo;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/api/account")
public class AccountController {

    private final UserRepo userRepo;

    public AccountController(UserRepo userRepo) {
        this.userRepo = userRepo;
    }

    /** RGPD : suppression du compte et de toutes les données associées
     *  (cascade ON DELETE sur profile, sessions, complétions). */
    @DeleteMapping
    @Transactional
    public ResponseEntity<Void> deleteAccount(@AuthenticationPrincipal UUID userId) {
        if (userId == null) return ResponseEntity.status(401).build();
        userRepo.deleteById(userId);
        return ResponseEntity.noContent().build();
    }
}
