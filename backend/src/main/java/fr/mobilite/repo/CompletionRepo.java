package fr.mobilite.repo;

import fr.mobilite.domain.ExerciseCompletion;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface CompletionRepo extends JpaRepository<ExerciseCompletion, UUID> {
}
