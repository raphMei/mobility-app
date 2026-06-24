// ----------------------------------------------------------------------------
// Construit la séquence d'étapes ("plan") d'un exercice à partir de ses champs,
// selon la logique précise du cahier des charges.
//
// Types d'étape :
//   { kind: 'timer',  seconds, title, sub }   -> compte à rebours auto
//   { kind: 'manual', title, sub }            -> l'utilisateur appuie sur "Fait"
//   { kind: 'recovery', seconds }             -> récup automatique entre séries
// ----------------------------------------------------------------------------

export function buildPlan(e) {
  const steps = []
  const sets = e.sets || 1

  // Cas 1 : exercice en temps continu (pas de séries)
  if (e.durationSeconds && !e.sets) {
    if (e.repsPerSide) {
      steps.push({ kind: 'timer', seconds: e.durationSeconds, title: 'Côté gauche' })
      steps.push({ kind: 'timer', seconds: e.durationSeconds, title: 'Côté droit' })
    } else {
      steps.push({ kind: 'timer', seconds: e.durationSeconds, title: 'En cours' })
    }
    return steps
  }

  // Cas 2 : séries
  for (let i = 1; i <= sets; i++) {
    const setLabel = sets > 1 ? `Série ${i}/${sets}` : null

    if (e.repsPerSide && !e.holdSeconds) {
      // pas de timer : un appui "Fait" par côté
      steps.push({ kind: 'manual', title: 'Côté gauche', sub: setLabel, reps: e.reps })
      steps.push({ kind: 'manual', title: 'Côté droit', sub: setLabel, reps: e.reps })
    } else if (e.holdSeconds) {
      // timer = maintien × reps (× 2 si par côté et série unique gérée plus bas)
      const repCount = e.reps || 1
      if (e.repsPerSide) {
        steps.push({ kind: 'timer', seconds: e.holdSeconds * repCount, title: 'Côté gauche', sub: setLabel })
        steps.push({ kind: 'timer', seconds: e.holdSeconds * repCount, title: 'Côté droit', sub: setLabel })
      } else {
        const total = sets === 1 ? e.holdSeconds * repCount : e.holdSeconds * repCount
        steps.push({ kind: 'timer', seconds: total, title: setLabel || 'Maintien', sub: `${repCount} × ${e.holdSeconds}s` })
      }
    } else {
      // séries de reps : appui manuel
      steps.push({ kind: 'manual', title: setLabel || 'Série', sub: e.reps ? `${e.reps} reps` : null })
    }

    // récup entre les séries (sauf après la dernière)
    if (i < sets && e.recoverySeconds) {
      steps.push({ kind: 'recovery', seconds: e.recoverySeconds })
    }
  }

  return steps
}

export function fmtTime(s) {
  const m = Math.floor(s / 60)
  const sec = Math.max(0, Math.round(s % 60))
  return m > 0 ? `${m}:${String(sec).padStart(2, '0')}` : `${sec}`
}
