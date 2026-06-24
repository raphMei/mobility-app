package fr.mobilite.service;

import fr.mobilite.domain.Enums.Phase;
import fr.mobilite.domain.Enums.RestDayChoice;
import fr.mobilite.domain.Enums.TibiaPain;
import fr.mobilite.domain.Exercise;
import fr.mobilite.domain.RoutineDay;
import fr.mobilite.domain.UserProfile;
import fr.mobilite.repo.ExerciseRepo;
import fr.mobilite.repo.ProfileRepo;
import fr.mobilite.repo.RoutineDayRepo;
import fr.mobilite.web.ApiException;
import fr.mobilite.web.Dtos.ExerciseDto;
import fr.mobilite.web.Dtos.RoutineDto;
import fr.mobilite.web.Mappers;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.UUID;

@Service
public class RoutineService {

    private static final long TIBIA_BONUS_EXERCISE_ID = 900L;
    private static final DayOfWeek FALLBACK_ACTIVE_DAY = DayOfWeek.SUNDAY; // contenu de repli (Flow)

    private final RoutineDayRepo repo;
    private final ProfileRepo profileRepo;
    private final ExerciseRepo exerciseRepo;

    public RoutineService(RoutineDayRepo repo, ProfileRepo profileRepo, ExerciseRepo exerciseRepo) {
        this.repo = repo;
        this.profileRepo = profileRepo;
        this.exerciseRepo = exerciseRepo;
    }

    /** Entité brute d'un jour (pour la logique interne : streak, sessions). */
    @Transactional(readOnly = true)
    public RoutineDay forDay(DayOfWeek day) {
        return repo.findByDayOfWeek(day)
                .orElseThrow(() -> ApiException.notFound("Aucune routine pour " + day));
    }

    /** Routine effective d'une date pour un utilisateur (personnalisée). */
    @Transactional(readOnly = true)
    public RoutineDto effectiveRoutine(LocalDate date, UUID userId) {
        DayOfWeek dow = date.getDayOfWeek();
        UserProfile profile = userId == null ? null : profileRepo.findById(userId).orElse(null);
        RestDayChoice restChoice = profile != null && profile.getRestDay() != null
                ? profile.getRestDay() : RestDays.DEFAULT;

        // Jour de repos (selon le profil) -> écran repos
        if (RestDays.isRestDay(restChoice, dow)) {
            return new RoutineDto(dow, "Repos", "Shabbat", "#B45309", true, 0, List.of());
        }

        // Jour actif : choisir le contenu (repli si le jour calendaire n'a pas de routine)
        RoutineDay content = repo.findByDayOfWeek(dow)
                .filter(d -> !d.isRest() && !d.getExercises().isEmpty())
                .orElseGet(() -> forDay(FALLBACK_ACTIVE_DAY));

        List<Exercise> exercises = new ArrayList<>(content.getExercises());

        // Finisher tibia (perso) : seulement pour la séance du jour
        boolean isToday = date.equals(LocalDate.now());
        TibiaPain pain = profile == null ? TibiaPain.NONE : profile.getTibiaPain();
        if (isToday && pain != null && pain != TibiaPain.NONE) {
            exerciseRepo.findById(TIBIA_BONUS_EXERCISE_ID).ifPresent(exercises::add);
        }

        List<ExerciseDto> dtos = exercises.stream()
                .sorted(Comparator.comparingInt((Exercise e) -> phaseRank(e.getPhase()))
                        .thenComparingInt(Exercise::getOrderInPhase))
                .map(Mappers::exercise)
                .toList();

        return new RoutineDto(dow, content.getTheme(), content.getTag(), content.getColorHex(),
                false, content.getDurationMin(), dtos);
    }

    private static int phaseRank(Phase p) {
        return switch (p) {
            case WARMUP -> 0;
            case MAIN -> 1;
            case COOLDOWN -> 2;
        };
    }
}
