// ----------------------------------------------------------------------------
// Données statiques (seed) — repli OFFLINE, miroir de la migration V4 backend.
// Source de vérité = la base (Flyway). Ici uniquement pour l'usage hors-ligne.
// Phases: WARMUP (Réveil) · MAIN (Bloc) · COOLDOWN (Fin)
// ----------------------------------------------------------------------------

const yt = (q) => `https://www.youtube.com/results?search_query=${q.replace(/\s+/g, '+')}+exercise+tutorial`

const ex = (o) => ({
  sets: null,
  reps: null,
  repsPerSide: false,
  holdSeconds: null,
  durationSeconds: null,
  recoverySeconds: null,
  tempoDown: null,
  doseText: null,
  cue: null,
  errorToAvoid: null,
  feel: null,
  demoUrl: null,
  steps: [],
  ...o,
})

const monday = {
  dayOfWeek: 'MONDAY', theme: 'Hanches', tag: 'Hip mobility', colorHex: '#C2410C', isRest: false, durationMin: 15,
  exercises: [
    ex({ id: 101, phase: 'WARMUP', order: 1, name: 'Cercles de hanches', reps: 5, doseText: '5 / sens',
      steps: ['Debout, mains sur les hanches.', 'Dessine de grands cercles avec le bassin, lents et amples.'],
      cue: 'Garde le buste droit, ce sont les hanches qui bougent.', feel: 'Articulation qui se réveille, aucune douleur.', demoUrl: yt('hip circles mobility') }),
    ex({ id: 102, phase: 'WARMUP', order: 2, name: 'Balancements de jambe (avant/arrière)', reps: 10, repsPerSide: true, doseText: '10 / jambe',
      steps: ["Une main au mur pour l'équilibre.", "Balance la jambe d'avant en arrière, relâchée."],
      cue: 'Amplitude progressive, ne force pas le 1er balancement.', feel: "Ischios et fléchisseurs qui s'activent.", demoUrl: yt('leg swings front to back') }),
    ex({ id: 103, phase: 'WARMUP', order: 3, name: 'Balancements latéraux', reps: 10, repsPerSide: true, doseText: '10 / jambe',
      steps: ['Face au mur, deux mains posées.', 'Balance la jambe de gauche à droite devant toi.'],
      cue: 'Bassin stable, ne te tords pas.', feel: 'Intérieur/extérieur de cuisse.', demoUrl: yt('lateral leg swings') }),
    ex({ id: 104, phase: 'MAIN', order: 1, name: '90/90 hip switches', sets: 2, reps: 8, repsPerSide: true, recoverySeconds: 30, doseText: '2 × 8 /c',
      steps: ["Assis au sol, une jambe devant à 90°, l'autre sur le côté à 90°.", "Pivote les deux genoux pour passer d'un côté à l'autre.", 'Reste grand, poitrine haute.'],
      cue: "Va seulement jusqu'où tu contrôles, sans t'aider des mains si possible.", errorToAvoid: 'Arrondir le dos et tomber en arrière.', feel: 'Rotation profonde dans la hanche.', demoUrl: yt('90 90 hip switch') }),
    ex({ id: 105, phase: 'MAIN', order: 2, name: 'Couch stretch (fléchisseur de hanche)', sets: 1, holdSeconds: 45, repsPerSide: true, doseText: '45 s /c',
      steps: ['Genou arrière au sol, tibia contre un mur/canapé.', 'Pied avant à plat, pousse le bassin vers l\'avant.', 'Serre la fesse arrière pour intensifier.'],
      cue: 'Bascule le bassin vers l\'arrière (rétroversion) pour viser le psoas.', errorToAvoid: 'Cambrer le bas du dos au lieu d\'étirer la hanche.', feel: 'Étirement à l\'avant de la cuisse/aine arrière.', demoUrl: yt('couch stretch hip flexor') }),
    ex({ id: 106, phase: 'MAIN', order: 3, name: 'Pigeon (figure-4)', sets: 1, holdSeconds: 45, repsPerSide: true, doseText: '45 s /c',
      steps: ['Tibia avant replié au sol, jambe arrière tendue derrière.', 'Avance le buste vers l\'avant, dos long.'],
      cue: 'Si trop intense, place une serviette sous la fesse avant.', errorToAvoid: 'Forcer le genou avant en rotation.', feel: 'Fessier de la jambe avant.', demoUrl: yt('pigeon pose stretch') }),
    ex({ id: 107, phase: 'MAIN', order: 4, name: 'Grenouille (frog stretch)', sets: 1, holdSeconds: 45, doseText: '45 s',
      steps: ['À quatre pattes, écarte les genoux, tibias alignés.', 'Recule doucement le bassin vers les talons.'],
      cue: 'Mouvement minuscule, les adducteurs sont sensibles.', errorToAvoid: 'Aller trop loin trop vite.', feel: 'Intérieur des cuisses (adducteurs).', demoUrl: yt('frog stretch adductors') }),
    ex({ id: 108, phase: 'MAIN', order: 5, name: 'Fente cosaque latérale', reps: 8, repsPerSide: true, doseText: '8 /c',
      steps: ['Pieds très écartés.', 'Plie une jambe et descends sur ce côté, l\'autre jambe tendue.', 'Remonte et passe de l\'autre côté.'],
      cue: 'Talons au sol, poitrine haute.', feel: 'Adducteurs + mobilité de cheville.', demoUrl: yt('cossack squat') }),
    ex({ id: 109, phase: 'COOLDOWN', order: 1, name: 'Deep squat hold', durationSeconds: 90, doseText: '1 à 2 min',
      steps: ['Accroupis-toi le plus bas possible, talons au sol.', 'Coudes contre l\'intérieur des genoux, pousse-les vers l\'extérieur.', 'Respire dans la position.'],
      cue: 'Si les talons décollent, mets une petite cale dessous.', feel: 'Hanches, chevilles, bas du dos qui se relâchent.', demoUrl: yt('deep squat hold mobility') }),
  ],
}

const tuesday = {
  dayOfWeek: 'TUESDAY', theme: 'Tibia & Chevilles', tag: 'Rehab périostite', colorHex: '#0E7490', isRest: false, durationMin: 15,
  exercises: [
    ex({ id: 201, phase: 'WARMUP', order: 1, name: 'Cercles de chevilles', reps: 10, repsPerSide: true, doseText: '10 / sens / pied',
      steps: ['Assis ou debout, lève un pied.', 'Dessine des cercles lents avec la pointe.'], feel: 'Cheville qui se délie.', demoUrl: yt('ankle circles mobility') }),
    ex({ id: 202, phase: 'WARMUP', order: 2, name: 'Flexion / pointe de pied', reps: 15, repsPerSide: true, doseText: '15 / pied',
      steps: ['Pointe le pied loin, puis ramène les orteils vers toi à fond.'], cue: 'Va au bout de chaque amplitude.', feel: "Tibialis et mollet qui s'activent.", demoUrl: yt('ankle dorsiflexion plantarflexion') }),
    ex({ id: 203, phase: 'MAIN', order: 1, name: 'Tibialis raises', sets: 3, reps: 20, recoverySeconds: 45, doseText: '3 × 15-20',
      steps: ['Dos contre un mur, talons à ~20 cm du mur.', 'Garde les talons au sol, lève les pointes de pieds le plus haut possible.', 'Descends lentement.'],
      cue: "L'exo clé contre la périostite : contrôle la descente.", errorToAvoid: "Plier les genoux ou s'aider d'un élan.", feel: "Brûlure à l'avant du tibia (muscle, pas l'os).", demoUrl: yt('tibialis raises wall') }),
    ex({ id: 204, phase: 'MAIN', order: 2, name: 'Marche sur les talons', sets: 2, holdSeconds: 30, recoverySeconds: 30, doseText: '2 × 30 s',
      steps: ['Lève les pointes de pieds et marche uniquement sur les talons.'], cue: 'Petits pas, pointes bien relevées.', feel: 'Avant du tibia qui travaille.', demoUrl: yt('heel walks tibialis') }),
    ex({ id: 205, phase: 'MAIN', order: 3, name: 'Mollets debout (descente lente)', sets: 3, reps: 12, tempoDown: 3, recoverySeconds: 45, doseText: '3 × 12',
      steps: ['Monte sur la pointe des pieds.', 'Descends en 3 secondes, contrôlé.'], cue: 'La phase lente de descente est la plus importante.', errorToAvoid: 'Rebondir en bas.', feel: 'Mollets sous tension.', demoUrl: yt('slow eccentric calf raises') }),
    ex({ id: 206, phase: 'MAIN', order: 4, name: 'Dorsiflexion genou-au-mur', reps: 8, repsPerSide: true, doseText: '8 /c',
      steps: ["Pied à ~10 cm d'un mur, avance le genou vers le mur sans décoller le talon.", 'Recule le pied si tu touches trop facilement.'], cue: "Cherche l'amplitude, pas la force.", feel: 'Étirement profond dans la cheville.', demoUrl: yt('knee to wall ankle mobility') }),
    ex({ id: 207, phase: 'MAIN', order: 5, name: 'Étirement mollet (gastroc + soléaire)', holdSeconds: 30, repsPerSide: true, doseText: '30 s /c chaque',
      steps: ['Jambe tendue contre un mur = gastrocnémien (haut du mollet).', 'Puis genou légèrement fléchi = soléaire (bas du mollet).'], cue: 'Talon toujours au sol.', feel: 'Étirement le long du mollet.', demoUrl: yt('calf stretch wall gastrocnemius soleus') }),
    ex({ id: 208, phase: 'COOLDOWN', order: 1, name: 'Auto-massage tibia/mollet (optionnel)', durationSeconds: 60, doseText: '1 min',
      steps: ['Avec un rouleau ou une balle, masse doucement le mollet et le bord du tibia.'], cue: "Évite d'appuyer fort directement sur l'os douloureux.", feel: 'Relâchement, jamais de douleur vive.', demoUrl: yt('calf foam rolling') }),
  ],
}

const wednesday = {
  dayOfWeek: 'WEDNESDAY', theme: 'Dos haut & Épaules', tag: 'Thoracique + épaules', colorHex: '#7C3AED', isRest: false, durationMin: 15,
  exercises: [
    ex({ id: 301, phase: 'WARMUP', order: 1, name: 'Cat-cow', reps: 8, doseText: '8',
      steps: ['À quatre pattes.', 'Inspire : creuse le dos, regard vers le haut.', 'Expire : arrondis le dos, menton vers la poitrine.'], cue: 'Mouvement vertèbre par vertèbre.', feel: 'Toute la colonne qui se mobilise.', demoUrl: yt('cat cow stretch') }),
    ex({ id: 302, phase: 'WARMUP', order: 2, name: 'Cercles de bras', reps: 10, doseText: '10 / sens',
      steps: ['Debout, grands cercles avec les bras tendus.', 'Avant puis arrière.'], feel: 'Épaules qui chauffent.', demoUrl: yt('arm circles warm up') }),
    ex({ id: 303, phase: 'MAIN', order: 1, name: 'Thread the needle', reps: 8, repsPerSide: true, doseText: '8 /c',
      steps: ['À quatre pattes, passe un bras sous le corps, épaule vers le sol.', 'Reviens en ouvrant ce bras vers le plafond.'], cue: 'Suis ta main du regard pour ouvrir le haut du dos.', errorToAvoid: 'Bouger le bassin au lieu du torse.', feel: 'Rotation du haut du dos.', demoUrl: yt('thread the needle thoracic') }),
    ex({ id: 304, phase: 'MAIN', order: 2, name: 'Open book', reps: 8, repsPerSide: true, doseText: '8 /c',
      steps: ['Allongé sur le côté, genoux pliés, bras tendus devant joints.', "Ouvre le bras du dessus en suivant des yeux jusqu'à toucher le sol derrière."], cue: 'Garde les genoux collés au sol.', feel: 'Ouverture de la poitrine et du dos.', demoUrl: yt('open book thoracic rotation') }),
    ex({ id: 305, phase: 'MAIN', order: 3, name: 'Extension thoracique (rouleau ou chaise)', reps: 8, doseText: '8',
      steps: ['Rouleau en travers du haut du dos (ou bord de chaise).', 'Mains derrière la tête, déroule vers l\'arrière puis reviens.'], cue: 'Cible le haut du dos, pas les lombaires.', errorToAvoid: 'Cambrer le bas du dos.', feel: 'Extension du haut du dos.', demoUrl: yt('thoracic extension foam roller') }),
    ex({ id: 306, phase: 'MAIN', order: 4, name: 'Shoulder pass-through', reps: 10, doseText: '10',
      steps: ['Bâton ou sangle, prise large.', 'Passe-le au-dessus de la tête vers l\'arrière puis reviens devant.'], cue: "Élargis la prise si c'est trop dur.", errorToAvoid: 'Plier les coudes.', feel: 'Mobilité large des épaules.', demoUrl: yt('shoulder pass through stick') }),
    ex({ id: 307, phase: 'MAIN', order: 5, name: 'Étirement pec (cadre de porte)', holdSeconds: 30, repsPerSide: true, doseText: '30 s /c',
      steps: ['Avant-bras contre le cadre, coude à hauteur d\'épaule.', "Avance d'un pas pour étirer le pectoral."], cue: 'Buste droit, ne te penche pas.', feel: 'Étirement de la poitrine.', demoUrl: yt('doorway pec stretch') }),
    ex({ id: 308, phase: 'COOLDOWN', order: 1, name: "Posture de l'enfant (bras tendus)", durationSeconds: 60, doseText: '1 min',
      steps: ['À genoux, fesses vers les talons, bras tendus loin devant.', 'Pose le front, respire.'], feel: 'Dos et épaules qui se relâchent.', demoUrl: yt('child pose stretch') }),
  ],
}

const thursday = {
  dayOfWeek: 'THURSDAY', theme: 'Chaîne postérieure & Ischios', tag: 'Hamstrings', colorHex: '#15803D', isRest: false, durationMin: 15,
  exercises: [
    ex({ id: 401, phase: 'WARMUP', order: 1, name: 'Leg swings', reps: 10, repsPerSide: true, doseText: '10 / jambe',
      steps: ["Main au mur, balance la jambe d'avant en arrière, relâchée."], feel: 'Ischios qui se réveillent.', demoUrl: yt('leg swings') }),
    ex({ id: 402, phase: 'WARMUP', order: 2, name: 'Good morning à vide', reps: 10, doseText: '10',
      steps: ['Debout, mains sur la nuque, genoux souples.', 'Bascule le buste vers l\'avant en gardant le dos plat, puis remonte.'], cue: 'Pousse les fesses vers l\'arrière.', errorToAvoid: 'Arrondir le dos.', feel: 'Étirement/activation des ischios.', demoUrl: yt('bodyweight good morning') }),
    ex({ id: 403, phase: 'MAIN', order: 1, name: 'Roll-down debout', reps: 5, doseText: '5',
      steps: ['Debout, déroule la colonne vers le bas vertèbre par vertèbre.', 'Relâche la tête et les bras, puis remonte lentement.'], cue: 'Très lent, genoux légèrement souples.', feel: "Toute la chaîne arrière qui s'allonge.", demoUrl: yt('standing roll down spine') }),
    ex({ id: 404, phase: 'MAIN', order: 2, name: 'Étirement ischios avec sangle', holdSeconds: 45, repsPerSide: true, doseText: '45 s /c',
      steps: ['Allongé sur le dos, une sangle/serviette autour du pied.', 'Tends la jambe vers le plafond, tire doucement vers toi.'], cue: "Garde l'autre jambe au sol si possible.", errorToAvoid: 'Plier le genou de la jambe étirée.', feel: 'Arrière de la cuisse.', demoUrl: yt('hamstring stretch strap supine') }),
    ex({ id: 405, phase: 'MAIN', order: 3, name: 'Forward fold debout', durationSeconds: 60, doseText: '1 min',
      steps: ['Debout, penche-toi vers l\'avant, mains vers le sol.', 'Genoux légèrement souples, relâche la nuque.'], cue: 'Cherche à ramener le ventre vers les cuisses, pas les mains vers le sol.', feel: 'Ischios et bas du dos.', demoUrl: yt('standing forward fold') }),
    ex({ id: 406, phase: 'MAIN', order: 4, name: 'Glute bridge', reps: 12, doseText: '12',
      steps: ['Sur le dos, pieds à plat près des fesses.', 'Pousse dans les talons, monte le bassin, serre les fessiers en haut.'], cue: 'Ne cambre pas, c\'est la fesse qui pousse.', errorToAvoid: 'Pousser avec le bas du dos.', feel: 'Fessiers et ischios.', demoUrl: yt('glute bridge') }),
    ex({ id: 407, phase: 'MAIN', order: 5, name: 'Chien tête en bas', holdSeconds: 45, doseText: '45 s',
      steps: ['En V inversé, mains et pieds au sol, fesses vers le ciel.', 'Pousse les talons vers le sol.'], cue: 'Garde le dos long, quitte à plier un peu les genoux.', feel: 'Mollets, ischios, épaules.', demoUrl: yt('downward dog') }),
    ex({ id: 408, phase: 'COOLDOWN', order: 1, name: 'Jambes au mur', durationSeconds: 120, doseText: '2 min',
      steps: ['Allongé, fesses près du mur, jambes tendues à la verticale contre le mur.', 'Respire et relâche.'], feel: 'Détente complète, retour veineux.', demoUrl: yt('legs up the wall') }),
  ],
}

const friday = {
  dayOfWeek: 'FRIDAY', theme: 'Tibia & Mobilité globale', tag: 'Rehab + flow', colorHex: '#0E7490', isRest: false, durationMin: 15,
  exercises: [
    ex({ id: 501, phase: 'WARMUP', order: 1, name: 'Cercles de chevilles + sautillements (2 pieds)', durationSeconds: 120, doseText: '2 min',
      steps: ['Cercles de chevilles, puis petits sautillements légers sur DEUX pieds.'], cue: 'Jamais sur un seul pied tant que le tibia tire.', feel: 'Chevilles et mollets réveillés.', demoUrl: yt('ankle warm up pogo') }),
    ex({ id: 502, phase: 'MAIN', order: 1, name: 'Tibialis raises', sets: 3, reps: 20, recoverySeconds: 45, doseText: '3 × 15-20',
      steps: ['Dos au mur, talons au sol, lève les pointes le plus haut possible, descente lente.'], cue: "L'exo central anti-périostite.", errorToAvoid: "Prendre de l'élan.", feel: 'Avant du tibia (muscle).', demoUrl: yt('tibialis raises wall') }),
    ex({ id: 503, phase: 'MAIN', order: 2, name: 'Mollets excentriques', sets: 3, reps: 12, tempoDown: 3, recoverySeconds: 45, doseText: '3 × 12',
      steps: ['Monte sur la pointe, descends en 3 secondes.'], cue: 'Tout le travail est dans la descente.', feel: 'Mollets sous tension.', demoUrl: yt('slow eccentric calf raises') }),
    ex({ id: 504, phase: 'MAIN', order: 3, name: 'Dorsiflexion genou-au-mur', reps: 8, repsPerSide: true, doseText: '8 /c',
      steps: ['Genou vers le mur sans décoller le talon.'], feel: 'Étirement de cheville.', demoUrl: yt('knee to wall ankle mobility') }),
    ex({ id: 505, phase: 'MAIN', order: 4, name: 'Deep squat tenu + oscillations', durationSeconds: 60, doseText: '1 min',
      steps: ['Accroupi profond, talons au sol.', 'Fais de petites oscillations gauche-droite.'], cue: 'Pousse les genoux vers l\'extérieur avec les coudes.', feel: 'Hanches et chevilles.', demoUrl: yt('deep squat hold mobility') }),
    ex({ id: 506, phase: 'MAIN', order: 5, name: "World's greatest stretch", reps: 5, repsPerSide: true, doseText: '5 /c',
      steps: ['Grande fente avant.', 'Pose la main au sol côté pied avant, puis ouvre l\'autre bras vers le ciel en rotation.', 'Reviens et change de côté.'], cue: 'Le combo mobilité le plus complet.', feel: 'Hanches, dos, épaules en une fois.', demoUrl: yt('worlds greatest stretch') }),
    ex({ id: 507, phase: 'COOLDOWN', order: 1, name: 'Étirement mollets', holdSeconds: 30, repsPerSide: true, doseText: '30 s /c chaque',
      steps: ['Gastroc jambe tendue, puis soléaire genou fléchi, talon au sol.'], feel: 'Étirement du mollet.', demoUrl: yt('calf stretch wall') }),
  ],
}

const saturday = {
  dayOfWeek: 'SATURDAY', theme: 'Shabbat', tag: 'Repos', colorHex: '#B45309', isRest: true, durationMin: 0, exercises: [],
}

const sunday = {
  dayOfWeek: 'SUNDAY', theme: 'Flow souplesse globale', tag: 'Récap de la semaine', colorHex: '#BE123C', isRest: false, durationMin: 15,
  exercises: [
    ex({ id: 701, phase: 'WARMUP', order: 1, name: 'Réveil articulaire complet', durationSeconds: 120, doseText: '2 min',
      steps: ['Enchaîne cercles de chevilles, hanches, épaules, nuque.', 'Quelques cat-cow.'], feel: 'Tout le corps qui se met en route.', demoUrl: yt('full body joint warm up') }),
    ex({ id: 702, phase: 'MAIN', order: 1, name: "World's greatest stretch", reps: 5, repsPerSide: true, doseText: '5 /c',
      steps: ['Fente avant, main au sol, ouvre l\'autre bras en rotation.'], feel: 'Hanches, dos, épaules.', demoUrl: yt('worlds greatest stretch') }),
    ex({ id: 703, phase: 'MAIN', order: 2, name: 'Deep squat + rotation thoracique', reps: 8, doseText: '8',
      steps: ['En squat profond, pose une main au sol et ouvre l\'autre bras vers le ciel.', 'Alterne les côtés.'], cue: 'Reste bas pendant la rotation.', feel: 'Hanches + haut du dos.', demoUrl: yt('deep squat thoracic rotation') }),
    ex({ id: 704, phase: 'MAIN', order: 3, name: 'Pigeon', holdSeconds: 45, repsPerSide: true, doseText: '45 s /c',
      steps: ['Tibia avant replié, jambe arrière tendue, buste qui avance.'], feel: 'Fessier.', demoUrl: yt('pigeon pose stretch') }),
    ex({ id: 705, phase: 'MAIN', order: 4, name: 'Forward fold', durationSeconds: 60, doseText: '1 min',
      steps: ['Penché en avant, relâche la nuque, genoux souples.'], feel: 'Ischios et dos.', demoUrl: yt('standing forward fold') }),
    ex({ id: 706, phase: 'MAIN', order: 5, name: '90/90 hip switches', reps: 8, repsPerSide: true, doseText: '8 /c',
      steps: ["Assis, jambes en équerre, pivote d'un côté à l'autre."], feel: 'Rotation des hanches.', demoUrl: yt('90 90 hip switch') }),
    ex({ id: 707, phase: 'MAIN', order: 6, name: 'Cobra / extension douce', holdSeconds: 30, doseText: '30 s',
      steps: ['Allongé sur le ventre, mains sous les épaules, monte le buste en gardant le bassin au sol.'], cue: 'Épaules basses, sans forcer les lombaires.', feel: "Ouverture de l'avant du corps.", demoUrl: yt('cobra stretch') }),
    ex({ id: 708, phase: 'COOLDOWN', order: 1, name: 'Deep squat hold', durationSeconds: 90, doseText: '1 à 2 min',
      steps: ['Accroupi profond, respire et relâche.'], feel: 'Détente des hanches.', demoUrl: yt('deep squat hold mobility') }),
  ],
}

export const ROUTINE_DAYS = { MONDAY: monday, TUESDAY: tuesday, WEDNESDAY: wednesday, THURSDAY: thursday, FRIDAY: friday, SATURDAY: saturday, SUNDAY: sunday }

const ORDER = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY']

export const PHASE_LABELS = { WARMUP: { label: 'Réveil' }, MAIN: { label: 'Bloc' }, COOLDOWN: { label: 'Fin' } }
export const PHASE_ORDER = ['WARMUP', 'MAIN', 'COOLDOWN']

export function getDayKey(date = new Date()) {
  return ORDER[date.getDay()]
}

export function getRoutineForDate(date = new Date()) {
  return ROUTINE_DAYS[getDayKey(date)]
}

// Dose lisible : on privilégie le texte exact (doseText), sinon on calcule.
export function doseLabel(e) {
  if (e.doseText) return e.doseText
  const parts = []
  if (e.sets && e.reps) parts.push(`${e.sets} × ${e.reps}${e.repsPerSide ? '/c' : ''}`)
  else if (e.sets && e.holdSeconds) parts.push(`${e.sets} × ${e.holdSeconds}s`)
  else if (e.holdSeconds) parts.push(`${e.holdSeconds}s${e.repsPerSide ? '/c' : ''}`)
  else if (e.durationSeconds) parts.push(`${e.durationSeconds}s`)
  else if (e.reps) parts.push(`${e.reps}${e.repsPerSide ? '/c' : ''}`)
  return parts.join(' · ') || '—'
}
