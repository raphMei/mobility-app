package fr.mobilite.repo;

import fr.mobilite.domain.DailySession;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface SessionRepo extends JpaRepository<DailySession, UUID> {
    Optional<DailySession> findByUserIdAndDate(UUID userId, LocalDate date);
    List<DailySession> findByUserIdOrderByDateDesc(UUID userId);
    List<DailySession> findByUserIdAndDateBetween(UUID userId, LocalDate from, LocalDate to);
}
