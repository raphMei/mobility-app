# Mobilité Matin — API (Spring Boot)

API REST du suivi de routine de mobilité. **Spring Boot 3.4 · Java 21 · PostgreSQL · Flyway · JWT**.

## Démarrer

### 1. Base de données

**Option A — Docker** (recommandé) :
```bash
docker compose up -d
```

**Option B — Postgres local** :
```bash
createdb mobilite
psql -d postgres -c "CREATE ROLE mobilite LOGIN PASSWORD 'mobilite';"
psql -d postgres -c "GRANT ALL PRIVILEGES ON DATABASE mobilite TO mobilite;"
```

### 2. Lancer l'API
```bash
mvn spring-boot:run
```
Flyway applique le schéma (`V1`) et le seed des 7 jours / 25 exercices (`V2`) au démarrage.
API sur **http://localhost:8080**.

Variables d'env (valeurs par défaut dev dans `application.yml`) :
`DB_URL`, `DB_USER`, `DB_PASSWORD`, `JWT_SECRET` (base64), `CORS_ORIGINS`.

> ⚠️ En prod, **toujours** injecter un `JWT_SECRET` propre. Le secret par défaut est dev-only.

## Endpoints

| Méthode | Route | Auth | Rôle |
|---|---|:--:|---|
| POST | `/api/auth/register` | — | Inscription → `{accessToken, refreshToken, user}` |
| POST | `/api/auth/login` | — | Connexion |
| POST | `/api/auth/refresh` | — | Renouvelle l'access token |
| GET | `/api/routine/today` | — | Routine du jour (publique, statique) |
| GET | `/api/routine/day/{dayOfWeek}` | — | Routine d'un jour (`MONDAY`…`SUNDAY`) |
| GET / PUT | `/api/profile` | ✓ | Profil utilisateur |
| GET | `/api/sessions` | ✓ | Historique des sessions |
| GET | `/api/sessions/today` | ✓ | Session du jour (créée si absente) |
| POST | `/api/sessions/{id}/start` | ✓ | Démarre la session |
| POST | `/api/sessions/{id}/complete` | ✓ | Termine (calcule la règle 70%) |
| POST | `/api/sessions/{id}/skip` | ✓ | Marque ignorée |
| PUT | `/api/sessions/{id}/feedback` | ✓ | Ressenti tibia (0-5) / énergie (1-5) |
| POST | `/api/sessions/{id}/exercises/{exId}/done` | ✓ | Exercice fait |
| POST | `/api/sessions/{id}/exercises/{exId}/skip` | ✓ | Exercice passé |
| GET | `/api/stats/streak` | ✓ | `{current, best}` |
| GET | `/api/stats/overview` | ✓ | Streak, taux 30j, total exercices |
| GET | `/api/stats/tibia` | ✓ | Historique douleur tibia |
| POST / DELETE | `/api/notifications/subscribe` | ✓ | (Dés)abonnement Web Push |
| DELETE | `/api/account` | ✓ | **RGPD** : suppression compte + données (cascade) |

Auth : header `Authorization: Bearer <accessToken>`. Le principal est l'`UUID` utilisateur.

## Architecture

```
domain/      Entités JPA (AppUser, UserProfile, RoutineDay, Exercise,
             DailySession, ExerciseCompletion) + Enums
repo/        Spring Data JPA
security/    JwtService (jjwt HS256) + JwtAuthFilter
service/     AuthService, RoutineService, SessionService, StreakService
web/         Controllers, DTOs (records), Mappers, gestion d'erreurs
resources/db/migration/  V1__schema.sql, V2__seed_routine.sql (Flyway)
```

## Logique métier (parité avec le front)

- **Complétion** : un jour est `COMPLETED` si ≥ 70 % des exercices sont `DONE`.
- **Streak** : balayage arrière, jours de repos (Shabbat) **neutres**, grace period avant 2h.
- **Best streak** : balayage chronologique complet de l'historique.

## Vérifié

Démarrage OK, Flyway V1+V2 appliquées, smoke test complet passé :
register → session today → 3/4 done + 1 skip → complete (`COMPLETED`) → feedback → stats.
Accès protégé sans token → `403`.

## Reste à faire

- Brancher le **front** sur l'API (React Query + stockage du JWT, remplacer le store local).
- Notifications Web Push réelles (envoi serveur via clés VAPID).
- Endpoint export CSV des données.
- Tests d'intégration (Testcontainers).
