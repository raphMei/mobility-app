package fr.mobilite.web;

import fr.mobilite.domain.Enums.CompletionStatus;
import fr.mobilite.repo.SessionRepo;
import fr.mobilite.service.StreakService;
import fr.mobilite.web.Dtos.*;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.Comparator;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/stats")
public class StatsController {

    private final StreakService streak;
    private final SessionRepo sessionRepo;

    public StatsController(StreakService streak, SessionRepo sessionRepo) {
        this.streak = streak;
        this.sessionRepo = sessionRepo;
    }

    @GetMapping("/streak")
    public StreakDto streak(@AuthenticationPrincipal UUID userId) {
        return new StreakDto(streak.currentStreak(userId), streak.bestStreak(userId));
    }

    @GetMapping("/overview")
    public OverviewDto overview(@AuthenticationPrincipal UUID userId) {
        long totalDone = sessionRepo.findByUserIdOrderByDateDesc(userId).stream()
                .flatMap(s -> s.getCompletions().stream())
                .filter(c -> c.getStatus() == CompletionStatus.DONE)
                .count();
        return new OverviewDto(streak.currentStreak(userId), streak.bestStreak(userId),
                streak.completionRate(userId, 30), totalDone);
    }

    @GetMapping("/tibia")
    public List<TibiaPointDto> tibia(@AuthenticationPrincipal UUID userId) {
        return sessionRepo.findByUserIdOrderByDateDesc(userId).stream()
                .filter(s -> s.getTibiaPainRating() != null)
                .map(s -> new TibiaPointDto(s.getDate(), s.getTibiaPainRating()))
                .sorted(Comparator.comparing(TibiaPointDto::date))
                .toList();
    }
}
