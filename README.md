# Mobilité Matin

App de suivi de **routine de mobilité quotidienne** — 15 min chaque matin, un thème par jour,
timers guidés, suivi de streak. Mobile-first, thème sombre (utilisation le matin, lumière faible).

> Profil cible : pratiquant de musculation sérieux, raide, qui veut progresser en mobilité/souplesse
> et soigner une périostite. 15 min avant la salle. Repos le samedi (Shabbat).

## État actuel — Full-stack V1 branché ✅

Le **front React** est branché sur l'**API Spring Boot** (dossier `backend/`) via React Query + JWT.
Auth (inscription/connexion), routine, sessions et stats viennent du serveur ; le seed local
`src/data/routine.js` sert de repli offline pour la routine du jour.

Pour tout faire tourner : lancer l'API (`backend/`, voir son README) puis `npm run dev` ici.
Configurer l'URL API via `VITE_API_URL` (défaut `http://localhost:8080/api`).

✅ Routine du jour avec thème + couleur accent par jour
✅ Cards exercices (états : normal / actif-timer / complété / skippé)
✅ Modale détail (étapes, point clé, à éviter, ressenti, lien démo)
✅ **Timer guidé** : durée continue, séries, maintien×reps, par côté (gauche/droite), récup auto
✅ Progression du jour + temps restant estimé
✅ Streak (🔥) avec règle 70%, Shabbat neutre, grace period 2h
✅ Micro-célébration confetti aux paliers 7/14/30/60/90
✅ Écran Shabbat (samedi) sans culpabilisation
✅ Feedback fin de séance (douleur tibia 0-5, énergie 1-5)
✅ Bande semaine (L M M J V S D)

## Stack

| Couche | Choix |
|---|---|
| Front | React 18 + **Vite** |
| Styling | **Tailwind CSS v4** (plugin `@tailwindcss/vite`, config dans `src/index.css`) |
| State | **Zustand** (persisté localStorage) — React Query à brancher avec l'API |
| Typo | Barlow Condensed (titres) / Barlow (texte) — *design system ui-ux-pro-max* |
| Style | Dark Mode OLED, fond `#0E0E0E`, accent piloté par la couleur du jour |
| Back (à venir) | Java Spring Boot (REST) + PostgreSQL, Auth JWT |
| Déploiement | Vercel (front) + Railway/Render (back + DB) |

## Démarrer

```bash
npm install
npm run dev
```

> Astuce : pour tester un autre jour que celui réel, la routine est résolue dans
> `src/data/routine.js` (`getRoutineForDate`). Le samedi affiche l'écran Shabbat.

## Structure

```
src/
  data/routine.js          # Seed des 7 jours + exercices (= tables RoutineDay / Exercise)
  store/useSessionStore.js # Sessions, complétions, streak, stats (Zustand persist)
  lib/timerPlan.js         # Construction de la séquence d'étapes d'un exercice
  components/
    Timer.jsx              # Compte à rebours, pause, récup auto, manuel
    ExerciseCard.jsx       # 4 états de card
    ExerciseDetail.jsx     # Modale détail
    FeedbackModal.jsx      # Ressenti tibia / énergie
    RestDay.jsx            # Écran Shabbat
    WeekStrip.jsx          # Bande semaine
    Confetti.jsx           # Milestone streak
    icons.jsx              # Icônes SVG (pas d'emoji structurel)
  pages/Home.jsx           # Écran principal (assemble tout)
```

## Couleurs par jour

| Jour | Thème | Accent |
|---|---|---|
| Lundi | Hanches | `#C2410C` |
| Mardi | Tibia & Chevilles | `#0E7490` |
| Mercredi | Dos & Colonne | `#7C3AED` |
| Jeudi | Chaîne postérieure | `#15803D` |
| Vendredi | Tibia + Flow | `#0E7490` |
| Samedi | Repos / Shabbat | `#B45309` |
| Dimanche | Flow complet | `#BE123C` |

## Logique de streak (implémentée)

- Jour **complété** = ≥ 70 % des exercices en `DONE` (les `SKIPPED` ne comptent pas).
- Jours de repos (Shabbat) = **neutres**, ne cassent pas le streak.
- **Grace period** : avant 2h du matin, la séance de la veille reste validable.
- Paliers 7 / 14 / 30 / 60 / 90 → confetti + message (sans gamification agressive).

## Logique du timer (implémentée, cf. `lib/timerPlan.js`)

```
durationSeconds (sans séries)  → compte à rebours (× gauche/droite si par côté)
séries :
  par côté sans maintien       → appui "Fait" gauche puis droite
  maintien (holdSeconds)       → timer = holdSeconds × reps  (× 2 côtés si par côté)
  reps simples                 → appui "Série terminée"
  entre séries                 → timer de récupération auto (recoverySeconds)
```

## Backend ✅ (dossier `backend/`)

L'API **Spring Boot 3.4 + PostgreSQL** est construite et vérifiée de bout en bout
(auth JWT, routine, sessions, stats, RGPD, Web Push). Schéma + seed des 7 jours/25 exercices
via Flyway. Voir [`backend/README.md`](backend/README.md) pour le lancer et la liste des endpoints.

## Pages (navigation par onglets)

- **Routine** (`pages/Home.jsx`) — routine du jour, timers, complétion
- **Stats** (`pages/Stats.jsx`) — cartes (streak/record/taux/total), calendrier du mois
  (vert=complété, rouge=manqué, ambre=repos, gris=à venir), sparkline douleur tibia
- **Réglages** (`pages/Settings.jsx`) — jour de repos, niveau douleur tibia, toggle notifs,
  export CSV des séances, **suppression compte RGPD** (cascade), déconnexion
- **Onboarding** (`pages/Onboarding.jsx`) — 1ère connexion : prénom → séances/semaine →
  objectifs → heure de réveil, puis `PUT /profile` (passe `onboarding_completed` à true)

## Architecture front ↔ back

```
src/api/client.js   Fetch + JWT + refresh auto sur 401
src/api/auth.js     useLogin / useRegister
src/api/hooks.js    routine / session / stats / profile + mutations (React Query)
src/store/useAuthStore.js   Tokens + user (persist localStorage)
src/components/BottomNav.jsx  Nav 3 onglets
```

## Mode guidé, PWA, Web Push & Offline ✅

- **Mode guidé full-screen** (`components/GuidedSession.jsx`) — grand timer, enchaînement
  automatique de tous les exercices, prev/next, récup auto, son/vibration optionnels,
  marque chaque exercice DONE. Lancé depuis le bouton « Mode guidé » de la Routine.
- **PWA installable** — `public/manifest.webmanifest` + icônes (192/512/maskable) générées
  par `scripts/gen-icons.mjs`, service worker `public/sw.js`.
- **Web Push (VAPID)** — `src/lib/push.js` (souscription) ↔ backend (clés VAPID, `NotificationSender`
  via lib `web-push`, endpoint `GET /api/notifications/vapid-public-key`, rappel matinal planifié
  `ReminderScheduler`). Toggle dans Réglages.
- **Offline-first** — cache React Query persisté en localStorage (`PersistQueryClientProvider`)
  + service worker (cache de l'app shell). L'app reste consultable hors-ligne.

> ⚠️ **Service worker = production uniquement** (`import.meta.env.PROD`). En dev il servirait des
> modules Vite périmés et casserait le HMR. Tester le SW/offline via `npm run build && npm run preview`.

## Reste à faire

- OAuth Google · tests d'intégration backend (Testcontainers) · file d'attente de mutations offline
- Affiner le rappel push par fuseau horaire utilisateur (V1 = heure serveur)

**V2 / roadmap**
- Onboarding complet (nom → profil → objectifs → heure réveil)
- Mode guidé full-screen (un grand timer, enchaînement auto)
- Page Stats (calendrier mois, sparkline douleur tibia, taux complétion)
- Page Réglages (heure notif, jour de repos, export CSV, suppression compte RGPD)
- Web Push (service worker) + PWA installable
- Offline-first (cache des exercices du jour)
- OAuth Google

## Notes design (ui-ux-pro-max)

- Pas d'emoji comme icône structurelle → SVG (`icons.jsx`).
- Touch targets ≥ 44px, `prefers-reduced-motion` respecté, chiffres tabulaires sur les timers.
- Scrim modales 60 %, safe-areas gérées, contraste AA sur fond sombre.
