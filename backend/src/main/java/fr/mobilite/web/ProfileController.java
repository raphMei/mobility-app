package fr.mobilite.web;

import fr.mobilite.domain.UserProfile;
import fr.mobilite.repo.ProfileRepo;
import fr.mobilite.repo.UserRepo;
import fr.mobilite.web.Dtos.ProfileDto;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/profile")
public class ProfileController {

    private final ProfileRepo profileRepo;
    private final UserRepo userRepo;

    public ProfileController(ProfileRepo profileRepo, UserRepo userRepo) {
        this.profileRepo = profileRepo;
        this.userRepo = userRepo;
    }

    @GetMapping
    public ProfileDto get(@AuthenticationPrincipal UUID userId) {
        UserProfile p = profileRepo.findById(userId)
                .orElseThrow(() -> ApiException.notFound("Profil introuvable."));
        return Mappers.profile(p);
    }

    @PutMapping
    @Transactional
    public ProfileDto update(@AuthenticationPrincipal UUID userId, @RequestBody ProfileDto dto) {
        UserProfile p = profileRepo.findById(userId).orElseGet(() -> {
            UserProfile np = new UserProfile();
            np.setUserId(userId);
            return np;
        });
        if (dto.sportSessionsPerWeek() != null) p.setSportSessionsPerWeek(dto.sportSessionsPerWeek());
        if (dto.morningTime() != null) p.setMorningTime(dto.morningTime());
        if (dto.tibiaPain() != null) p.setTibiaPain(dto.tibiaPain());
        if (dto.restDay() != null) p.setRestDay(dto.restDay());
        if (dto.objectives() != null) p.setObjectives(dto.objectives());
        profileRepo.save(p);

        // l'onboarding est considéré complété dès la 1ère mise à jour de profil
        userRepo.findById(userId).ifPresent(u -> {
            if (!u.isOnboardingCompleted()) {
                u.setOnboardingCompleted(true);
                userRepo.save(u);
            }
        });
        return Mappers.profile(p);
    }
}
