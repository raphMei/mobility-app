package fr.mobilite.web;

import fr.mobilite.service.RoutineService;
import fr.mobilite.web.Dtos.RoutineDto;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.util.Locale;
import java.util.UUID;

@RestController
@RequestMapping("/api/routine")
public class RoutineController {

    private final RoutineService routineService;

    public RoutineController(RoutineService routineService) {
        this.routineService = routineService;
    }

    /** Routine du jour, personnalisée si l'utilisateur est authentifié (principal optionnel). */
    @GetMapping("/today")
    public RoutineDto today(@AuthenticationPrincipal UUID userId) {
        return routineService.effectiveRoutine(LocalDate.now(), userId);
    }

    @GetMapping("/day/{dayOfWeek}")
    public RoutineDto byDay(@PathVariable String dayOfWeek, @AuthenticationPrincipal UUID userId) {
        DayOfWeek day;
        try {
            day = DayOfWeek.valueOf(dayOfWeek.toUpperCase(Locale.ROOT));
        } catch (IllegalArgumentException e) {
            throw ApiException.badRequest("Jour invalide : " + dayOfWeek);
        }
        // date représentative de ce jour dans la semaine courante (aujourd'hui si même jour)
        LocalDate today = LocalDate.now();
        int delta = (day.getValue() - today.getDayOfWeek().getValue() + 7) % 7;
        return routineService.effectiveRoutine(today.plusDays(delta), userId);
    }
}
