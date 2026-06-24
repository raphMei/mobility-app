package fr.mobilite.repo;

import fr.mobilite.domain.UserProfile;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface ProfileRepo extends JpaRepository<UserProfile, UUID> {
}
