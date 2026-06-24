package fr.mobilite.web;

import fr.mobilite.domain.Enums.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.time.DayOfWeek;
import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.Set;
import java.util.UUID;

/** DTOs d'API regroupés (records immuables). */
public final class Dtos {
    private Dtos() {}

    // ---- Auth ----
    public record RegisterRequest(
            @Email @NotBlank String email,
            @NotBlank @Size(min = 8, message = "8 caractères minimum") String password,
            String name) {}

    public record LoginRequest(@Email @NotBlank String email, @NotBlank String password) {}

    public record RefreshRequest(@NotBlank String refreshToken) {}

    public record AuthResponse(String accessToken, String refreshToken, UserDto user) {}

    public record UserDto(UUID id, String email, String name, boolean onboardingCompleted) {}

    // ---- Profile ----
    public record ProfileDto(
            Integer sportSessionsPerWeek,
            LocalTime morningTime,
            TibiaPain tibiaPain,
            RestDayChoice restDay,
            Set<Objective> objectives) {}

    // ---- Routine ----
    public record ExerciseDto(
            Long id, Phase phase, int orderInPhase, String name,
            Integer sets, Integer reps, boolean repsPerSide, Integer holdSeconds,
            Integer tempoUp, Integer tempoDown, Integer durationSeconds, Integer recoverySeconds,
            String doseText, String description, List<String> steps, String cue, String errorToAvoid,
            String feel, String imageUrl, String svgKey, String demoUrl) {}

    public record RoutineDto(
            DayOfWeek dayOfWeek, String theme, String tag, String colorHex,
            boolean rest, int durationMin, List<ExerciseDto> exercises) {}

    // ---- Sessions ----
    public record CompletionDto(Long exerciseId, CompletionStatus status, Integer setsCompleted) {}

    public record SessionDto(
            UUID id, LocalDate date, DayOfWeek dayOfWeek, SessionStatus status,
            Instant startedAt, Instant completedAt, Integer durationActualSeconds,
            Integer tibiaPainRating, Integer energyLevel, String notes,
            List<CompletionDto> completions) {}

    public record FeedbackRequest(Integer tibiaPain, Integer energyLevel, String notes) {}

    public record CompleteRequest(Integer durationActualSeconds) {}

    // ---- Stats ----
    public record StreakDto(int current, int best) {}

    public record OverviewDto(int currentStreak, int bestStreak, int completionRate30d, long totalExercisesDone) {}

    public record TibiaPointDto(LocalDate date, int rating) {}

    // ---- Notifications ----
    public record PushSubscriptionRequest(String subscription) {}
}
