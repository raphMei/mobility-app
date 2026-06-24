# Mobilité Matin — API (Spring Boot)

API REST du suivi de routine de mobilité. **Spring Boot 3.4 · Java 21 · PostgreSQL · Flyway · JWT**.

## Démarrer

### 0. Configuration (obligatoire)

Aucun secret n'est commité : l'app **refuse de démarrer** sans `JWT_SECRET` et
`DB_PASSWORD` (fail-fast). Copier le modèle et le remplir :
```bash
cp .env.example .env
# Générer les secrets :
openssl rand -base64 48   # -> JWT_SECRET
openssl rand -base64 24   # -> DB_PASSWORD / POSTGRES_PASSWORD
npx web-push generate-vapid-keys   # -> VAPID_PUBLIC / VAPID_PRIVATE (optionnel)
```

### 1. Base de données

**Option A — Docker** (recommandé) — lit `backend/.env` :
```bash
docker compose up -d
```

**Option B — Postgres local** (remplacer `<password>`) :
```bash
createdb mobilite
psql -d postgres -c "CREATE ROLE mobilite LOGIN PASSWORD '<password>';"
psql -d postgres -c "GRANT ALL PRIVILEGES ON DATABASE mobilite TO mobilite;"
```

### 2. Lancer l'API
```bash
# Charger le .env dans l'environnement, puis lancer :
set -a && source .env && set +a
mvn spring-boot:run
```
Flyway applique le schéma (`V1`) et le seed des 7 jours / 25 exercices (`V2`) au démarrage.
API sur **http://localhost:8080**.

Variables d'env (cf. `.env.example`) :
`DB_URL`, `DB_USER`, `DB_PASSWORD` (**requis**), `JWT_SECRET` (base64, **requis**),
`JWT_ACCESS_TTL` (15 min par défaut), `CORS_ORIGINS`, `VAPID_*`, `RATE_LIMIT_*`.

## Sécurité

- **Secrets** : jamais de valeur par défaut pour `JWT_SECRET`/`DB_PASSWORD`. Régénérer
  toute clé qui aurait pu être exposée dans l'historique git.
- **Rate limiting** : `/auth/login` et `/auth/register` sont limités par IP (bucket4j,
  en mémoire). Stockage mémoire → pour du multi-instance, passer sur Redis/Hazelcast.
- **Tokens** : JWT stateless, access token court (15 min). La déconnexion et la
  suppression de compte sont côté client ; un token volé reste valide jusqu'à expiration.
  Pour une révocation immédiate, prévoir une blacklist courte (Redis) ou un `tokenVersion`.
- **En-têtes** : HSTS, `nosniff`, `X-Frame-Options: DENY`, Referrer-Policy (cf. `SecurityConfig`).
  HSTS n'est honoré que servi en **HTTPS** : terminer le TLS au reverse-proxy.
- **CORS** : en prod, mettre `CORS_ORIGINS` au domaine réel HTTPS (pas `localhost`).
- **Front** : CSP stricte appliquée au build statique (cf. `../public/_headers`).

### Exemple nginx (front statique + CSP/HSTS)
```nginx
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-Frame-Options "DENY" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Content-Security-Policy "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https:; connect-src 'self' https://API_ORIGIN; frame-ancestors 'none'; base-uri 'self'; object-src 'none'" always;
```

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
