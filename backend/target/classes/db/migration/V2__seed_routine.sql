-- Seed statique : 7 jours de routine + exercices (miroir de src/data/routine.js)
-- day_of_week ISO : MONDAY=1 ... SUNDAY=7

INSERT INTO routine_day (id, day_of_week, theme, tag, color_hex, is_rest, duration_min) VALUES
 (1, 'MONDAY',    'Hanches',             'Hip mobility',   '#C2410C', FALSE, 15),
 (2, 'TUESDAY',   'Tibia & Chevilles',   'Shin & ankle',   '#0E7490', FALSE, 15),
 (3, 'WEDNESDAY', 'Dos & Colonne',       'Spine mobility', '#7C3AED', FALSE, 15),
 (4, 'THURSDAY',  'Chaîne postérieure',  'Posterior chain','#15803D', FALSE, 15),
 (5, 'FRIDAY',    'Tibia + Flow',        'Shin & flow',    '#0E7490', FALSE, 15),
 (6, 'SATURDAY',  'Repos',               'Shabbat',        '#B45309', TRUE,  0),
 (7, 'SUNDAY',    'Flow complet',        'Full body flow', '#BE123C', FALSE, 15);

-- ===================== LUNDI — Hanches =====================
INSERT INTO exercise (id, routine_day_id, phase, order_in_phase, name, sets, reps, reps_per_side, hold_seconds, tempo_up, tempo_down, duration_seconds, recovery_seconds, description, steps, cue, error_to_avoid, feel, demo_url) VALUES
 (101, 1, 'WARMUP', 1, 'Cercles de hanche au sol', NULL, NULL, TRUE, NULL, NULL, NULL, 45, NULL,
  'À quatre pattes, dessine de grands cercles avec un genou pour réveiller la capsule de hanche.',
  '["Position quadrupédie, dos neutre","Lève un genou et trace un grand cercle vers l''avant","8 cercles avant puis 8 arrière, change de côté"]'::jsonb,
  'Garde le bassin stable, le mouvement vient de la hanche.', 'Cambrer le bas du dos pour aller plus loin.', 'Un échauffement dans le pli de l''aine.', NULL),
 (102, 1, 'WARMUP', 2, '90/90 transitions', NULL, NULL, FALSE, NULL, NULL, NULL, 60, NULL,
  'Assis, passe d''un côté à l''autre en gardant les deux genoux à 90°.',
  '["Assis, jambe avant et arrière à 90°","Bascule lentement vers l''autre côté sans les mains","Alterne en continu, contrôlé"]'::jsonb,
  'Poitrine haute, mouvement lent.', NULL, 'Travail rotation interne/externe de hanche.', 'https://www.youtube.com/watch?v=jZQV4_8z5J0'),
 (103, 1, 'MAIN', 1, 'Fente cossack', 3, 6, TRUE, NULL, NULL, NULL, NULL, 30,
  'Fente latérale profonde pour ouvrir adducteurs et hanches.',
  '["Pieds très larges","Plie une jambe, l''autre tendue, talon au sol","Descends contrôlé puis change de côté"]'::jsonb,
  'Talon de la jambe pliée bien ancré.', 'Décoller le talon ou arrondir le dos.', 'Étirement adducteurs côté jambe tendue.', NULL),
 (104, 1, 'MAIN', 2, 'Pont fessier tempo', 3, 8, FALSE, 2, 1, 2, NULL, 30,
  'Renforcement des fessiers en contrôle pour stabiliser la hanche.',
  '["Sur le dos, pieds à plat","Monte le bassin en 1s","Tiens 2s en haut, descends en 2s"]'::jsonb,
  'Serre les fessiers en haut, côtes basses.', 'Pousser avec le bas du dos au lieu des fessiers.', 'Contraction nette des fessiers.', NULL),
 (105, 1, 'COOLDOWN', 1, 'Pigeon assis', 1, NULL, TRUE, 40, NULL, NULL, NULL, NULL,
  'Étirement profond du fessier et de la hanche externe.',
  '["Une jambe pliée devant, l''autre tendue derrière","Penche le buste vers l''avant","Respire et relâche"]'::jsonb,
  'Garde le pied avant flex pour protéger le genou.', NULL, 'Étirement profond dans la fesse.', NULL);

-- ===================== MARDI — Tibia & Chevilles =====================
INSERT INTO exercise (id, routine_day_id, phase, order_in_phase, name, sets, reps, reps_per_side, hold_seconds, tempo_up, tempo_down, duration_seconds, recovery_seconds, description, steps, cue, error_to_avoid, feel, demo_url) VALUES
 (201, 2, 'WARMUP', 1, 'Pompes de cheville', NULL, NULL, FALSE, NULL, NULL, NULL, 45, NULL,
  'Flexion/extension de cheville pour activer la circulation et le tibial antérieur.',
  '["Assis jambes tendues","Pointe puis fléchis les pieds à fond","Rythme régulier"]'::jsonb,
  'Amplitude maximale à chaque répétition.', NULL, 'Réveil du tibia et du mollet.', NULL),
 (202, 2, 'MAIN', 1, 'Tibial raises au mur', 3, 15, FALSE, 1, NULL, NULL, NULL, 30,
  'Renforcement clé du tibial antérieur contre la périostite.',
  '["Dos au mur, talons à ~20cm","Lève les orteils vers les tibias","Contrôle la descente"]'::jsonb,
  'Monte haut, descente lente.', 'Aller trop vite et perdre l''amplitude.', 'Brûlure sur l''avant du tibia — normal et recherché.', 'https://www.youtube.com/watch?v=oddNHvHnHj4'),
 (203, 2, 'MAIN', 2, 'Mobilité cheville au mur', 3, 8, TRUE, NULL, NULL, NULL, NULL, 20,
  'Dorsiflexion genou-au-mur pour gagner en amplitude de cheville.',
  '["Pied à ~10cm du mur","Avance le genou vers le mur sans décoller le talon","Reviens et répète"]'::jsonb,
  'Talon collé au sol en permanence.', NULL, 'Étirement à l''avant de la cheville.', NULL),
 (204, 2, 'COOLDOWN', 1, 'Étirement mollet droit', 1, NULL, TRUE, 40, NULL, NULL, NULL, NULL,
  'Étirement du gastrocnémien, jambe arrière tendue.',
  '["Fente avant mains au mur","Jambe arrière tendue, talon au sol","Pousse le talon vers le sol"]'::jsonb,
  'Hanches face au mur.', NULL, 'Étirement dans le mollet de la jambe arrière.', NULL);

-- ===================== MERCREDI — Dos & Colonne =====================
INSERT INTO exercise (id, routine_day_id, phase, order_in_phase, name, sets, reps, reps_per_side, hold_seconds, tempo_up, tempo_down, duration_seconds, recovery_seconds, description, steps, cue, error_to_avoid, feel, demo_url) VALUES
 (301, 3, 'WARMUP', 1, 'Chat-vache', NULL, NULL, FALSE, NULL, NULL, NULL, 60, NULL,
  'Mobilisation segment par segment de la colonne.',
  '["Quadrupédie","Arrondis le dos en expirant","Creuse en inspirant, lentement"]'::jsonb,
  'Bouge vertèbre par vertèbre.', NULL, 'Vague de mobilité le long du dos.', NULL),
 (302, 3, 'MAIN', 1, 'Rotation thoracique quadrupédie', 3, 8, TRUE, NULL, NULL, NULL, NULL, 25,
  'Ouverture de la cage thoracique en rotation.',
  '["Main derrière la tête en quadrupédie","Ouvre le coude vers le plafond","Suis le coude du regard"]'::jsonb,
  'Le mouvement vient du haut du dos, pas des lombaires.', NULL, 'Ouverture entre les omoplates.', NULL),
 (303, 3, 'MAIN', 2, 'Superman tempo', 3, 10, FALSE, 2, NULL, NULL, NULL, 30,
  'Renforcement des extenseurs du dos.',
  '["À plat ventre, bras devant","Lève bras et jambes","Tiens 2s, redescends contrôlé"]'::jsonb,
  'Regard vers le sol, nuque longue.', 'Casser la nuque vers l''arrière.', 'Travail dans le bas et milieu du dos.', NULL),
 (304, 3, 'COOLDOWN', 1, 'Posture de l''enfant', 1, NULL, FALSE, 50, NULL, NULL, NULL, NULL,
  'Relâchement du dos et des lombaires.',
  '["Assis sur les talons","Buste vers l''avant, bras tendus","Respire dans le dos"]'::jsonb,
  'Laisse le poids tomber.', NULL, 'Détente complète du dos.', NULL);

-- ===================== JEUDI — Chaîne postérieure =====================
INSERT INTO exercise (id, routine_day_id, phase, order_in_phase, name, sets, reps, reps_per_side, hold_seconds, tempo_up, tempo_down, duration_seconds, recovery_seconds, description, steps, cue, error_to_avoid, feel, demo_url) VALUES
 (401, 4, 'WARMUP', 1, 'Balancements jambe tendue', NULL, NULL, TRUE, NULL, NULL, NULL, 45, NULL,
  'Réveil dynamique des ischio-jambiers.',
  '["Appui sur un mur","Balance la jambe d''avant en arrière","Amplitude progressive"]'::jsonb,
  'Garde le dos droit.', NULL, 'Échauffement à l''arrière de la cuisse.', NULL),
 (402, 4, 'MAIN', 1, 'Good morning au poids du corps', 3, 10, FALSE, 1, NULL, NULL, NULL, 30,
  'Charnière de hanche pour les ischios et les fessiers.',
  '["Mains sur la nuque, légère flexion de genou","Bascule le buste vers l''avant, dos plat","Reviens en serrant les fessiers"]'::jsonb,
  'Pousse les fesses vers l''arrière.', 'Arrondir le dos en descendant.', 'Étirement-contraction des ischios.', NULL),
 (403, 4, 'MAIN', 2, 'Hip hinge sur une jambe', 3, 6, TRUE, NULL, NULL, NULL, NULL, 30,
  'Stabilité et force de la chaîne postérieure unilatérale.',
  '["Sur une jambe, légère flexion","Bascule le buste, jambe libre vers l''arrière","Reviens contrôlé"]'::jsonb,
  'Hanches alignées, ne pas s''ouvrir.', NULL, 'Ischio + fessier de la jambe d''appui.', NULL),
 (404, 4, 'COOLDOWN', 1, 'Étirement ischios assis', 1, NULL, FALSE, 45, NULL, NULL, NULL, NULL,
  'Étirement statique des ischio-jambiers.',
  '["Assis, jambes tendues","Buste vers l''avant, dos long","Respire et relâche"]'::jsonb,
  'Vise le ventre vers les cuisses, pas le nez vers les genoux.', NULL, 'Étirement à l''arrière des cuisses.', NULL);

-- ===================== VENDREDI — Tibia + Flow =====================
INSERT INTO exercise (id, routine_day_id, phase, order_in_phase, name, sets, reps, reps_per_side, hold_seconds, tempo_up, tempo_down, duration_seconds, recovery_seconds, description, steps, cue, error_to_avoid, feel, demo_url) VALUES
 (501, 5, 'WARMUP', 1, 'Marche talons / pointes', NULL, NULL, FALSE, NULL, NULL, NULL, 45, NULL,
  'Activation tibial et mollet en alternance.',
  '["Sur place","20s sur les talons (orteils en l''air)","20s sur la pointe des pieds"]'::jsonb,
  'Reste gainé et grand.', NULL, 'Réveil tibia + mollet.', NULL),
 (502, 5, 'MAIN', 1, 'Tibial raises lestés', 3, 12, FALSE, NULL, NULL, NULL, NULL, 30,
  'Renforcement progressif du tibial antérieur.',
  '["Dos au mur","Lève les orteils le plus haut possible","Descente lente"]'::jsonb,
  'Amplitude complète.', NULL, 'Brûlure sur l''avant du tibia.', NULL),
 (503, 5, 'MAIN', 2, 'Flow mobilité au sol', NULL, NULL, FALSE, NULL, NULL, NULL, 90, NULL,
  'Enchaînement fluide hanches-colonne pour finir la semaine.',
  '["Enchaîne 90/90, world''s greatest stretch, cobra","Respire et bouge en continu","Sans à-coups"]'::jsonb,
  'Cherche la fluidité, pas la performance.', NULL, 'Corps entier qui se délie.', NULL),
 (504, 5, 'COOLDOWN', 1, 'Étirement tibial à genoux', 1, NULL, TRUE, 30, NULL, NULL, NULL, NULL,
  'Étirement de l''avant de la cheville et du tibia.',
  '["À genoux, dessus des pieds au sol","Assieds-toi doucement sur les talons","Recule si trop intense"]'::jsonb,
  'Progressif, jamais douloureux.', NULL, 'Étirement à l''avant de la cheville/tibia.', NULL);

-- ===================== DIMANCHE — Flow complet =====================
INSERT INTO exercise (id, routine_day_id, phase, order_in_phase, name, sets, reps, reps_per_side, hold_seconds, tempo_up, tempo_down, duration_seconds, recovery_seconds, description, steps, cue, error_to_avoid, feel, demo_url) VALUES
 (701, 7, 'WARMUP', 1, 'Respiration + mobilisation douce', NULL, NULL, FALSE, NULL, NULL, NULL, 60, NULL,
  'Réveil en douceur, respiration et grands mouvements.',
  '["Debout, bras au ciel à l''inspir","Enroule vers le sol à l''expir","Répète lentement"]'::jsonb,
  'Synchronise souffle et mouvement.', NULL, 'Corps qui s''ouvre doucement.', NULL),
 (702, 7, 'MAIN', 1, 'World''s greatest stretch', 2, 5, TRUE, NULL, NULL, NULL, NULL, 20,
  'Étirement-mobilité tout le corps, exercice de référence.',
  '["Fente avant profonde","Coude vers le sol côté jambe avant","Ouvre en rotation vers le plafond"]'::jsonb,
  'Reste gainé, mouvement contrôlé.', NULL, 'Hanches, thoracique et ischios en même temps.', NULL),
 (703, 7, 'MAIN', 2, 'Flow vinyasa lent', NULL, NULL, FALSE, NULL, NULL, NULL, 120, NULL,
  'Enchaînement chien tête en bas / cobra / enfant.',
  '["Enchaîne les postures en respirant","Reste 3-4 respirations par posture","Sans forcer"]'::jsonb,
  'Fluide et calme.', NULL, 'Détente globale.', NULL),
 (704, 7, 'COOLDOWN', 1, 'Torsion allongée', 1, NULL, TRUE, 40, NULL, NULL, NULL, NULL,
  'Relâchement de la colonne en rotation.',
  '["Sur le dos, ramène un genou vers l''opposé","Épaules au sol","Respire et relâche"]'::jsonb,
  'Laisse la gravité faire le travail.', NULL, 'Détente du bas du dos.', NULL);
