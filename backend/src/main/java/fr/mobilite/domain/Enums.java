package fr.mobilite.domain;

/** Regroupe les énumérations du domaine (hors java.time.DayOfWeek réutilisé tel quel). */
public final class Enums {
    private Enums() {}

    public enum Phase { WARMUP, MAIN, COOLDOWN }

    public enum SessionStatus { NOT_STARTED, IN_PROGRESS, COMPLETED, SKIPPED, REST_DAY }

    public enum CompletionStatus { DONE, SKIPPED }

    public enum TibiaPain { NONE, MILD, MODERATE }

    public enum RestDayChoice { SATURDAY, SUNDAY, OTHER, NONE }

    public enum Objective { MOBILITY, FLEXIBILITY, RUNNING, PAIN_RELIEF }
}
