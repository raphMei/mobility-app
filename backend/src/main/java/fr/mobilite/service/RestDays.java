package fr.mobilite.service;

import fr.mobilite.domain.Enums.RestDayChoice;

import java.time.DayOfWeek;

/** Traduit le choix de jour de repos du profil en jour de la semaine effectif. */
public final class RestDays {
    private RestDays() {}

    public static final RestDayChoice DEFAULT = RestDayChoice.SATURDAY;

    /** Jour de repos effectif (null si aucun). OTHER est traité comme Samedi par défaut. */
    public static DayOfWeek restDayOf(RestDayChoice choice) {
        if (choice == null) choice = DEFAULT;
        return switch (choice) {
            case SATURDAY, OTHER -> DayOfWeek.SATURDAY;
            case SUNDAY -> DayOfWeek.SUNDAY;
            case NONE -> null;
        };
    }

    public static boolean isRestDay(RestDayChoice choice, DayOfWeek day) {
        DayOfWeek rest = restDayOf(choice);
        return rest != null && rest == day;
    }
}
