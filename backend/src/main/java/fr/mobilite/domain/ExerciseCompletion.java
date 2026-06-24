package fr.mobilite.domain;

import fr.mobilite.domain.Enums.CompletionStatus;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.Instant;
import java.util.UUID;

/** Statut d'un exercice au sein d'une session. */
@Entity
@Table(name = "exercise_completion",
       uniqueConstraints = @UniqueConstraint(columnNames = {"session_id", "exercise_id"}))
@Getter
@Setter
public class ExerciseCompletion {

    @Id
    @GeneratedValue
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "session_id", nullable = false)
    private DailySession session;

    @Column(name = "exercise_id", nullable = false)
    private Long exerciseId;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private CompletionStatus status;

    @Column(name = "sets_completed")
    private Integer setsCompleted;

    @Column(name = "completed_at", nullable = false)
    private Instant completedAt = Instant.now();
}
