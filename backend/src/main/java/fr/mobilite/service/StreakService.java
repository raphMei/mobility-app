package fr.mobilite.service;

import fr.mobilite.domain.DailySession;
import fr.mobilite.domain.Enums.CompletionStatus;
import fr.mobilite.domain.Enums.RestDayChoice;
import fr.mobilite.domain.Enums.SessionStatus;
import fr.mobilite.domain.UserProfile;
import fr.mobilite.repo.ProfileRepo;
import fr.mobilite.repo.SessionRepo;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

/** Streak + taux de complétion. Règles : 70% DONE = jour complété,
 *  jour de repos (selon le profil) neutre, grace period 2h. */
@Service
public class StreakService {

    public static final double COMPLETION_THRESHOLD = 0.70;

    private final SessionRepo sessionRepo;
    private final ProfileRepo profileRepo;

    public StreakService(SessionRepo sessionRepo, ProfileRepo profileRepo) {
        this.sessionRepo = sessionRepo;
        this.profileRepo = profileRepo;
    }

    private RestDayChoice restChoiceFor(UUID userId) {
        UserProfile p = profileRepo.findById(userId).orElse(null);
        return p != null && p.getRestDay() != null ? p.getRestDay() : RestDays.DEFAULT;
    }

    @Transactional(readOnly = true)
    public int currentStreak(UUID userId) {
        RestDayChoice rest = restChoiceFor(userId);
        LocalDate d = LocalDate.now();
        if (LocalDateTime.now().getHour() < 2) d = d.minusDays(1); // grace period

        int streak = 0;
        for (int i = 0; i < 400; i++) {
            if (RestDays.isRestDay(rest, d.getDayOfWeek())) { d = d.minusDays(1); continue; }

            DailySession s = sessionRepo.findByUserIdAndDate(userId, d).orElse(null);
            if (s != null && s.getStatus() == SessionStatus.COMPLETED) {
                streak++;
                d = d.minusDays(1);
            } else if (i == 0) {
                d = d.minusDays(1); // aujourd'hui pas encore fini -> on ne casse pas
            } else {
                break;
            }
        }
        return streak;
    }

    @Transactional(readOnly = true)
    public int completionRate(UUID userId, int days) {
        RestDayChoice rest = restChoiceFor(userId);
        LocalDate from = LocalDate.now().minusDays(days - 1L);
        Map<LocalDate, DailySession> byDate = new HashMap<>();
        for (DailySession s : sessionRepo.findByUserIdAndDateBetween(userId, from, LocalDate.now())) {
            byDate.put(s.getDate(), s);
        }
        int active = 0, done = 0;
        LocalDate d = LocalDate.now();
        for (int i = 0; i < days; i++) {
            if (!RestDays.isRestDay(rest, d.getDayOfWeek())) {
                active++;
                DailySession s = byDate.get(d);
                if (s != null && s.getStatus() == SessionStatus.COMPLETED) done++;
            }
            d = d.minusDays(1);
        }
        return active == 0 ? 0 : Math.round(done * 100f / active);
    }

    @Transactional(readOnly = true)
    public int bestStreak(UUID userId) {
        List<DailySession> all = sessionRepo.findByUserIdOrderByDateDesc(userId);
        if (all.isEmpty()) return 0;
        RestDayChoice rest = restChoiceFor(userId);
        Map<LocalDate, SessionStatus> byDate = new HashMap<>();
        LocalDate first = LocalDate.now();
        for (DailySession s : all) {
            byDate.put(s.getDate(), s.getStatus());
            if (s.getDate().isBefore(first)) first = s.getDate();
        }
        int best = 0, run = 0;
        for (LocalDate d = first; !d.isAfter(LocalDate.now()); d = d.plusDays(1)) {
            if (RestDays.isRestDay(rest, d.getDayOfWeek())) continue; // neutre
            if (byDate.get(d) == SessionStatus.COMPLETED) {
                run++;
                best = Math.max(best, run);
            } else {
                run = 0;
            }
        }
        return best;
    }

    /** Un jour est complété si >= 70% des exercices de la routine sont DONE. */
    public boolean isDayCompleted(DailySession s, int totalExercises) {
        if (totalExercises == 0) return false;
        long done = s.getCompletions().stream()
                .filter(c -> c.getStatus() == CompletionStatus.DONE)
                .count();
        return (double) done / totalExercises >= COMPLETION_THRESHOLD;
    }
}
