package fr.mobilite.domain;

import fr.mobilite.domain.Enums.Objective;
import fr.mobilite.domain.Enums.RestDayChoice;
import fr.mobilite.domain.Enums.TibiaPain;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.time.LocalTime;
import java.util.HashSet;
import java.util.Set;
import java.util.UUID;

@Entity
@Table(name = "user_profile")
@Getter
@Setter
public class UserProfile {

    /** Clé primaire = clé étrangère vers app_user (relation 1-1). */
    @Id
    @Column(name = "user_id")
    private UUID userId;

    @Column(name = "sport_sessions_per_week")
    private Integer sportSessionsPerWeek;

    @Column(name = "morning_time")
    private LocalTime morningTime;

    @Enumerated(EnumType.STRING)
    @Column(name = "tibia_pain")
    private TibiaPain tibiaPain = TibiaPain.NONE;

    @Enumerated(EnumType.STRING)
    @Column(name = "rest_day")
    private RestDayChoice restDay = RestDayChoice.SATURDAY;

    /** Objectifs (array) stockés en jsonb. */
    @JdbcTypeCode(SqlTypes.JSON)
    @Column(columnDefinition = "jsonb")
    private Set<Objective> objectives = new HashSet<>();
}
