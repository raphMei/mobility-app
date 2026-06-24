package fr.mobilite.domain;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "app_user")
@Getter
@Setter
public class AppUser {

    @Id
    @GeneratedValue
    private UUID id;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(name = "password_hash", nullable = false)
    private String passwordHash;

    private String name;

    @Column(nullable = false)
    private String timezone = "Europe/Paris";

    @Column(name = "onboarding_completed", nullable = false)
    private boolean onboardingCompleted = false;

    /** PushSubscription JSON (Web Push) sérialisé, stocké tel quel en texte. */
    @Column(name = "push_subscription", columnDefinition = "text")
    private String pushSubscription;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt = Instant.now();
}
