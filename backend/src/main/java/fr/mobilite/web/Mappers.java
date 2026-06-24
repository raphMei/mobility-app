package fr.mobilite.web;

import fr.mobilite.domain.*;
import fr.mobilite.domain.Enums.Phase;
import fr.mobilite.web.Dtos.*;

import java.util.Comparator;
import java.util.List;

public final class Mappers {
    private Mappers() {}

    /** Ordre logique des phases (l'enum STRING trierait en alphabétique). */
    private static int phaseRank(Phase p) {
        return switch (p) {
            case WARMUP -> 0;
            case MAIN -> 1;
            case COOLDOWN -> 2;
        };
    }

    public static UserDto user(AppUser u) {
        return new UserDto(u.getId(), u.getEmail(), u.getName(), u.isOnboardingCompleted());
    }

    public static ProfileDto profile(UserProfile p) {
        return new ProfileDto(p.getSportSessionsPerWeek(), p.getMorningTime(),
                p.getTibiaPain(), p.getRestDay(), p.getObjectives());
    }

    public static ExerciseDto exercise(Exercise e) {
        return new ExerciseDto(e.getId(), e.getPhase(), e.getOrderInPhase(), e.getName(),
                e.getSets(), e.getReps(), e.isRepsPerSide(), e.getHoldSeconds(),
                e.getTempoUp(), e.getTempoDown(), e.getDurationSeconds(), e.getRecoverySeconds(),
                e.getDoseText(), e.getDescription(), e.getSteps(), e.getCue(), e.getErrorToAvoid(),
                e.getFeel(), e.getImageUrl(), e.getSvgKey(), e.getDemoUrl());
    }

    public static RoutineDto routine(RoutineDay d) {
        List<ExerciseDto> ex = d.getExercises().stream()
                .sorted(Comparator.comparingInt((Exercise e) -> phaseRank(e.getPhase()))
                        .thenComparingInt(Exercise::getOrderInPhase))
                .map(Mappers::exercise)
                .toList();
        return new RoutineDto(d.getDayOfWeek(), d.getTheme(), d.getTag(), d.getColorHex(),
                d.isRest(), d.getDurationMin(), ex);
    }

    public static CompletionDto completion(ExerciseCompletion c) {
        return new CompletionDto(c.getExerciseId(), c.getStatus(), c.getSetsCompleted());
    }

    public static SessionDto session(DailySession s) {
        List<CompletionDto> comps = s.getCompletions().stream().map(Mappers::completion).toList();
        return new SessionDto(s.getId(), s.getDate(), s.getDayOfWeek(), s.getStatus(),
                s.getStartedAt(), s.getCompletedAt(), s.getDurationActualSeconds(),
                s.getTibiaPainRating(), s.getEnergyLevel(), s.getNotes(), comps);
    }
}
