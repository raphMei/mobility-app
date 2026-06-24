package fr.mobilite.repo;

import fr.mobilite.domain.RoutineDay;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.DayOfWeek;
import java.util.Optional;

public interface RoutineDayRepo extends JpaRepository<RoutineDay, Long> {
    Optional<RoutineDay> findByDayOfWeek(DayOfWeek dayOfWeek);
}
