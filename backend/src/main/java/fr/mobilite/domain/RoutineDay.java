package fr.mobilite.domain;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.DayOfWeek;
import java.util.ArrayList;
import java.util.List;

/** Table statique : un thème de routine par jour de la semaine (seed Flyway). */
@Entity
@Table(name = "routine_day")
@Getter
@Setter
public class RoutineDay {

    @Id
    private Long id;

    @Enumerated(EnumType.STRING)
    @Column(name = "day_of_week", nullable = false, unique = true)
    private DayOfWeek dayOfWeek;

    private String theme;
    private String tag;

    @Column(name = "color_hex")
    private String colorHex;

    @Column(name = "is_rest", nullable = false)
    private boolean rest = false;

    @Column(name = "duration_min")
    private int durationMin;

    @OneToMany(mappedBy = "routineDay", fetch = FetchType.EAGER)
    @OrderBy("phase ASC, orderInPhase ASC")
    private List<Exercise> exercises = new ArrayList<>();
}
