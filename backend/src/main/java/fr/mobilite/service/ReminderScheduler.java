package fr.mobilite.service;

import fr.mobilite.domain.AppUser;
import fr.mobilite.domain.DailySession;
import fr.mobilite.domain.Enums.SessionStatus;
import fr.mobilite.domain.RoutineDay;
import fr.mobilite.domain.UserProfile;
import fr.mobilite.repo.ProfileRepo;
import fr.mobilite.repo.RoutineDayRepo;
import fr.mobilite.repo.SessionRepo;
import fr.mobilite.repo.UserRepo;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.LocalTime;

/** Envoie le rappel du matin aux utilisateurs abonnés, à leur heure de réveil,
 *  sauf jour de repos ou séance déjà complétée. Tourne chaque minute.
 *  (V1 : heure comparée en heure serveur ; à affiner par timezone utilisateur.) */
@Component
public class ReminderScheduler {

    private static final Logger log = LoggerFactory.getLogger(ReminderScheduler.class);

    private final UserRepo userRepo;
    private final ProfileRepo profileRepo;
    private final SessionRepo sessionRepo;
    private final RoutineDayRepo routineRepo;
    private final NotificationSender sender;

    public ReminderScheduler(UserRepo userRepo, ProfileRepo profileRepo, SessionRepo sessionRepo,
                             RoutineDayRepo routineRepo, NotificationSender sender) {
        this.userRepo = userRepo;
        this.profileRepo = profileRepo;
        this.sessionRepo = sessionRepo;
        this.routineRepo = routineRepo;
        this.sender = sender;
    }

    @Scheduled(cron = "0 * * * * *") // chaque minute (à la seconde 0)
    public void sendMorningReminders() {
        LocalTime now = LocalTime.now();
        LocalDate today = LocalDate.now();

        RoutineDay routine = routineRepo.findByDayOfWeek(today.getDayOfWeek()).orElse(null);
        if (routine != null && routine.isRest()) return; // jour de repos : pas de rappel

        for (AppUser u : userRepo.findByPushSubscriptionIsNotNull()) {
            UserProfile p = profileRepo.findById(u.getId()).orElse(null);
            if (p == null || p.getMorningTime() == null) continue;
            if (p.getMorningTime().getHour() != now.getHour() || p.getMorningTime().getMinute() != now.getMinute()) continue;

            DailySession s = sessionRepo.findByUserIdAndDate(u.getId(), today).orElse(null);
            if (s != null && s.getStatus() == SessionStatus.COMPLETED) continue; // déjà fait

            boolean ok = sender.send(u.getPushSubscription(), "Mobilité Matin",
                    "C'est l'heure de ta routine 💪 (15 min)", "/");
            log.info("Rappel matin -> {} : {}", u.getEmail(), ok ? "envoyé" : "échec");
        }
    }
}
