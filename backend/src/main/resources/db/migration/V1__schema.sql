-- Schéma initial — Mobilité Matin

CREATE TABLE app_user (
    id                   UUID PRIMARY KEY,
    email                VARCHAR(255) NOT NULL UNIQUE,
    password_hash        VARCHAR(255) NOT NULL,
    name                 VARCHAR(255),
    timezone             VARCHAR(64) NOT NULL DEFAULT 'Europe/Paris',
    onboarding_completed BOOLEAN NOT NULL DEFAULT FALSE,
    push_subscription    TEXT,
    created_at           TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE user_profile (
    user_id                 UUID PRIMARY KEY REFERENCES app_user(id) ON DELETE CASCADE,
    sport_sessions_per_week INTEGER,
    morning_time            TIME,
    tibia_pain              VARCHAR(16) DEFAULT 'NONE',
    rest_day                VARCHAR(16) DEFAULT 'SATURDAY',
    objectives              JSONB DEFAULT '[]'::jsonb
);

CREATE TABLE routine_day (
    id           BIGINT PRIMARY KEY,
    day_of_week  VARCHAR(16) NOT NULL UNIQUE,
    theme        VARCHAR(128),
    tag          VARCHAR(128),
    color_hex    VARCHAR(9),
    is_rest      BOOLEAN NOT NULL DEFAULT FALSE,
    duration_min INTEGER NOT NULL DEFAULT 15
);

CREATE TABLE exercise (
    id               BIGINT PRIMARY KEY,
    routine_day_id   BIGINT NOT NULL REFERENCES routine_day(id) ON DELETE CASCADE,
    phase            VARCHAR(16) NOT NULL,
    order_in_phase   INTEGER NOT NULL,
    name             VARCHAR(255),
    sets             INTEGER,
    reps             INTEGER,
    reps_per_side    BOOLEAN NOT NULL DEFAULT FALSE,
    hold_seconds     INTEGER,
    tempo_up         INTEGER,
    tempo_down       INTEGER,
    duration_seconds INTEGER,
    recovery_seconds INTEGER,
    description      TEXT,
    steps            JSONB DEFAULT '[]'::jsonb,
    cue              TEXT,
    error_to_avoid   TEXT,
    feel             TEXT,
    image_url        VARCHAR(512),
    svg_key          VARCHAR(64),
    demo_url         VARCHAR(512)
);

CREATE INDEX idx_exercise_day ON exercise(routine_day_id);

CREATE TABLE daily_session (
    id                      UUID PRIMARY KEY,
    user_id                 UUID NOT NULL REFERENCES app_user(id) ON DELETE CASCADE,
    date                    DATE NOT NULL,
    day_of_week             VARCHAR(16),
    status                  VARCHAR(16) NOT NULL DEFAULT 'NOT_STARTED',
    started_at              TIMESTAMPTZ,
    completed_at            TIMESTAMPTZ,
    duration_actual_seconds INTEGER,
    tibia_pain_rating       INTEGER,
    energy_level            INTEGER,
    notes                   TEXT,
    CONSTRAINT uq_session_user_date UNIQUE (user_id, date)
);

CREATE INDEX idx_session_user ON daily_session(user_id);

CREATE TABLE exercise_completion (
    id             UUID PRIMARY KEY,
    session_id     UUID NOT NULL REFERENCES daily_session(id) ON DELETE CASCADE,
    exercise_id    BIGINT NOT NULL REFERENCES exercise(id),
    status         VARCHAR(16) NOT NULL,
    sets_completed INTEGER,
    completed_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT uq_completion_session_exercise UNIQUE (session_id, exercise_id)
);
