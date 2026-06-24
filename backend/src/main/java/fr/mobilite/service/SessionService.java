package fr.mobilite.service;

import fr.mobilite.domain.*;
import fr.mobilite.domain.Enums.CompletionStatus;
import fr.mobilite.domain.Enums.RestDayChoice;
import fr.mobilite.domain.Enums.SessionStatus;
import fr.mobilite.repo.ProfileRepo;
import fr.mobilite.repo.SessionRepo;
import fr.mobilite.web.ApiException;
import fr.mobilite.web.Dtos.FeedbackRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Service
public class SessionService {

    private final SessionRepo sessionRepo;
    private final RoutineService routineService;
    private final StreakService streakService;
    private final ProfileRepo profileRepo;

    public SessionService(SessionRepo sessionRepo, RoutineService routineService,
                          StreakService streakService, ProfileRepo profileRepo) {
        this.sessionRepo = sessionRepo;
        this.routineService = routineService;
        this.streakService = streakService;
        this.profileRepo = profileRepo;
    }

    private RestDayChoice restChoiceFor(UUID userId) {
        UserProfile p = profileRepo.findById(userId).orElse(null);
        return p != null && p.getRestDay() != null ? p.getRestDay() : RestDays.DEFAULT;
    }

    @Transactional
    public DailySession getOrCreateToday(UUID userId) {
        LocalDate today = LocalDate.now();
        return sessionRepo.findByUserIdAndDate(userId, today).orElseGet(() -> {
            boolean rest = RestDays.isRestDay(restChoiceFor(userId), today.getDayOfWeek());
            DailySession s = new DailySession();
            s.setUserId(userId);
            s.setDate(today);
            s.setDayOfWeek(today.getDayOfWeek());
            s.setStatus(rest ? SessionStatus.REST_DAY : SessionStatus.NOT_STARTED);
            return sessionRepo.save(s);
        });
    }

    @Transactional(readOnly = true)
    public List<DailySession> list(UUID userId) {
        return sessionRepo.findByUserIdOrderByDateDesc(userId);
    }

    private DailySession owned(UUID userId, UUID sessionId) {
        DailySession s = sessionRepo.findById(sessionId)
                .orElseThrow(() -> ApiException.notFound("Session introuvable."));
        if (!s.getUserId().equals(userId)) {
            throw ApiException.notFound("Session introuvable."); // ne pas divulguer l'existence
        }
        return s;
    }

    @Transactional
    public DailySession start(UUID userId, UUID sessionId) {
        DailySession s = owned(userId, sessionId);
        if (s.getStartedAt() == null) s.setStartedAt(Instant.now());
        if (s.getStatus() == SessionStatus.NOT_STARTED) s.setStatus(SessionStatus.IN_PROGRESS);
        return sessionRepo.save(s);
    }

    @Transactional
    public DailySession markExercise(UUID userId, UUID sessionId, Long exerciseId, CompletionStatus status) {
        DailySession s = owned(userId, sessionId);
        ExerciseCompletion existing = s.getCompletions().stream()
                .filter(c -> c.getExerciseId().equals(exerciseId))
                .findFirst().orElse(null);
        if (existing == null) {
            ExerciseCompletion c = new ExerciseCompletion();
            c.setSession(s);
            c.setExerciseId(exerciseId);
            c.setStatus(status);
            c.setCompletedAt(Instant.now());
            s.getCompletions().add(c);
        } else {
            existing.setStatus(status);
            existing.setCompletedAt(Instant.now());
        }
        if (s.getStatus() == SessionStatus.NOT_STARTED) s.setStatus(SessionStatus.IN_PROGRESS);
        return sessionRepo.save(s);
    }

    @Transactional
    public DailySession complete(UUID userId, UUID sessionId, Integer durationSeconds) {
        DailySession s = owned(userId, sessionId);
        // total = nombre d'exercices de la routine EFFECTIVE (inclut le finisher perso éventuel)
        int total = routineService.effectiveRoutine(s.getDate(), userId).exercises().size();
        boolean completed = streakService.isDayCompleted(s, total);
        s.setStatus(completed ? SessionStatus.COMPLETED : SessionStatus.IN_PROGRESS);
        s.setCompletedAt(Instant.now());
        if (durationSeconds != null) s.setDurationActualSeconds(durationSeconds);
        return sessionRepo.save(s);
    }

    @Transactional
    public DailySession skip(UUID userId, UUID sessionId) {
        DailySession s = owned(userId, sessionId);
        s.setStatus(SessionStatus.SKIPPED);
        return sessionRepo.save(s);
    }

    @Transactional
    public DailySession feedback(UUID userId, UUID sessionId, FeedbackRequest req) {
        DailySession s = owned(userId, sessionId);
        if (req.tibiaPain() != null) {
            if (req.tibiaPain() < 0 || req.tibiaPain() > 5) throw ApiException.badRequest("tibiaPain doit être entre 0 et 5.");
            s.setTibiaPainRating(req.tibiaPain());
        }
        if (req.energyLevel() != null) {
            if (req.energyLevel() < 1 || req.energyLevel() > 5) throw ApiException.badRequest("energyLevel doit être entre 1 et 5.");
            s.setEnergyLevel(req.energyLevel());
        }
        if (req.notes() != null) s.setNotes(req.notes());
        return sessionRepo.save(s);
    }
}
