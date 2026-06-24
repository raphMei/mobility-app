package fr.mobilite.domain;

import fr.mobilite.domain.Enums.Phase;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.util.ArrayList;
import java.util.List;

/** Table statique : un exercice rattaché à un RoutineDay (seed Flyway). */
@Entity
@Table(name = "exercise")
@Getter
@Setter
public class Exercise {

    @Id
    private Long id;

    // nullable : les exercices "bonus" (perso) ne sont rattachés à aucun jour fixe
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "routine_day_id")
    private RoutineDay routineDay;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Phase phase;

    @Column(name = "order_in_phase", nullable = false)
    private int orderInPhase;

    private String name;

    private Integer sets;
    private Integer reps;

    @Column(name = "reps_per_side", nullable = false)
    private boolean repsPerSide = false;

    @Column(name = "hold_seconds")
    private Integer holdSeconds;

    @Column(name = "tempo_up")
    private Integer tempoUp;

    @Column(name = "tempo_down")
    private Integer tempoDown;

    @Column(name = "duration_seconds")
    private Integer durationSeconds;

    @Column(name = "recovery_seconds")
    private Integer recoverySeconds;

    // Dose affichée telle quelle (ex. "2 × 8 /c", "1 à 2 min"). Prioritaire à l'affichage.
    @Column(name = "dose_text")
    private String doseText;

    @Column(columnDefinition = "text")
    private String description;

    /** Étapes (array de strings) en jsonb. */
    @JdbcTypeCode(SqlTypes.JSON)
    @Column(columnDefinition = "jsonb")
    private List<String> steps = new ArrayList<>();

    @Column(columnDefinition = "text")
    private String cue;

    @Column(name = "error_to_avoid", columnDefinition = "text")
    private String errorToAvoid;

    @Column(columnDefinition = "text")
    private String feel;

    @Column(name = "image_url")
    private String imageUrl;

    @Column(name = "svg_key")
    private String svgKey;

    @Column(name = "demo_url")
    private String demoUrl;
}
