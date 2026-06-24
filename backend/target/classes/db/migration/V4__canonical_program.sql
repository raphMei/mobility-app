-- Re-seed du programme canonique (contenu exact du protocole utilisateur).
-- Flyway ayant figé V2, on remplace ici les données + on ajoute dose_text.

ALTER TABLE exercise ADD COLUMN dose_text VARCHAR(64);

-- Reset du contenu (dev) — on conserve l'exercice bonus 900 (routine_day_id NULL).
DELETE FROM exercise_completion;
DELETE FROM exercise WHERE routine_day_id IS NOT NULL;
DELETE FROM routine_day;

INSERT INTO routine_day (id, day_of_week, theme, tag, color_hex, is_rest, duration_min) VALUES
 (1, 'MONDAY',    'Hanches',                       'Hip mobility',          '#C2410C', FALSE, 15),
 (2, 'TUESDAY',   'Tibia & Chevilles',             'Rehab périostite',      '#0E7490', FALSE, 15),
 (3, 'WEDNESDAY', 'Dos haut & Épaules',            'Thoracique + épaules',  '#7C3AED', FALSE, 15),
 (4, 'THURSDAY',  'Chaîne postérieure & Ischios',  'Hamstrings',            '#15803D', FALSE, 15),
 (5, 'FRIDAY',    'Tibia & Mobilité globale',      'Rehab + flow',          '#0E7490', FALSE, 15),
 (6, 'SATURDAY',  'Shabbat',                       'Repos',                 '#B45309', TRUE,  0),
 (7, 'SUNDAY',    'Flow souplesse globale',        'Récap de la semaine',   '#BE123C', FALSE, 15);

-- =================== LUNDI — Hanches ===================
INSERT INTO exercise (id, routine_day_id, phase, order_in_phase, name, sets, reps, reps_per_side, hold_seconds, tempo_down, duration_seconds, recovery_seconds, dose_text, steps, cue, error_to_avoid, feel, demo_url) VALUES
 (101,1,'WARMUP',1,'Cercles de hanches',1,5,FALSE,NULL,NULL,NULL,NULL,'5 / sens',
  '["Debout, mains sur les hanches.","Dessine de grands cercles avec le bassin, lents et amples."]'::jsonb,
  'Garde le buste droit, ce sont les hanches qui bougent.',NULL,'Articulation qui se réveille, aucune douleur.','https://www.youtube.com/results?search_query=hip+circles+mobility+exercise+tutorial'),
 (102,1,'WARMUP',2,'Balancements de jambe (avant/arrière)',1,10,TRUE,NULL,NULL,NULL,NULL,'10 / jambe',
  '["Une main au mur pour l''équilibre.","Balance la jambe d''avant en arrière, relâchée."]'::jsonb,
  'Amplitude progressive, ne force pas le 1er balancement.',NULL,'Ischios et fléchisseurs qui s''activent.','https://www.youtube.com/results?search_query=leg+swings+front+to+back+exercise+tutorial'),
 (103,1,'WARMUP',3,'Balancements latéraux',1,10,TRUE,NULL,NULL,NULL,NULL,'10 / jambe',
  '["Face au mur, deux mains posées.","Balance la jambe de gauche à droite devant toi."]'::jsonb,
  'Bassin stable, ne te tords pas.',NULL,'Intérieur/extérieur de cuisse.','https://www.youtube.com/results?search_query=lateral+leg+swings+exercise+tutorial'),
 (104,1,'MAIN',1,'90/90 hip switches',2,8,TRUE,NULL,NULL,NULL,30,'2 × 8 /c',
  '["Assis au sol, une jambe devant à 90°, l''autre sur le côté à 90°.","Pivote les deux genoux pour passer d''un côté à l''autre.","Reste grand, poitrine haute."]'::jsonb,
  'Va seulement jusqu''où tu contrôles, sans t''aider des mains si possible.','Arrondir le dos et tomber en arrière.','Rotation profonde dans la hanche.','https://www.youtube.com/results?search_query=90+90+hip+switch+exercise+tutorial'),
 (105,1,'MAIN',2,'Couch stretch (fléchisseur de hanche)',1,NULL,TRUE,45,NULL,NULL,NULL,'45 s /c',
  '["Genou arrière au sol, tibia contre un mur/canapé.","Pied avant à plat, pousse le bassin vers l''avant.","Serre la fesse arrière pour intensifier."]'::jsonb,
  'Bascule le bassin vers l''arrière (rétroversion) pour viser le psoas.','Cambrer le bas du dos au lieu d''étirer la hanche.','Étirement à l''avant de la cuisse/aine arrière.','https://www.youtube.com/results?search_query=couch+stretch+hip+flexor+exercise+tutorial'),
 (106,1,'MAIN',3,'Pigeon (figure-4)',1,NULL,TRUE,45,NULL,NULL,NULL,'45 s /c',
  '["Tibia avant replié au sol, jambe arrière tendue derrière.","Avance le buste vers l''avant, dos long."]'::jsonb,
  'Si trop intense, place une serviette sous la fesse avant.','Forcer le genou avant en rotation.','Fessier de la jambe avant.','https://www.youtube.com/results?search_query=pigeon+pose+stretch+exercise+tutorial'),
 (107,1,'MAIN',4,'Grenouille (frog stretch)',1,NULL,FALSE,45,NULL,NULL,NULL,'45 s',
  '["À quatre pattes, écarte les genoux, tibias alignés.","Recule doucement le bassin vers les talons."]'::jsonb,
  'Mouvement minuscule, les adducteurs sont sensibles.','Aller trop loin trop vite.','Intérieur des cuisses (adducteurs).','https://www.youtube.com/results?search_query=frog+stretch+adductors+exercise+tutorial'),
 (108,1,'MAIN',5,'Fente cosaque latérale',1,8,TRUE,NULL,NULL,NULL,NULL,'8 /c',
  '["Pieds très écartés.","Plie une jambe et descends sur ce côté, l''autre jambe tendue.","Remonte et passe de l''autre côté."]'::jsonb,
  'Talons au sol, poitrine haute.',NULL,'Adducteurs + mobilité de cheville.','https://www.youtube.com/results?search_query=cossack+squat+exercise+tutorial'),
 (109,1,'COOLDOWN',1,'Deep squat hold',NULL,NULL,FALSE,NULL,NULL,90,NULL,'1 à 2 min',
  '["Accroupis-toi le plus bas possible, talons au sol.","Coudes contre l''intérieur des genoux, pousse-les vers l''extérieur.","Respire dans la position."]'::jsonb,
  'Si les talons décollent, mets une petite cale dessous.',NULL,'Hanches, chevilles, bas du dos qui se relâchent.','https://www.youtube.com/results?search_query=deep+squat+hold+mobility+exercise+tutorial');

-- =================== MARDI — Tibia & Chevilles ===================
INSERT INTO exercise (id, routine_day_id, phase, order_in_phase, name, sets, reps, reps_per_side, hold_seconds, tempo_down, duration_seconds, recovery_seconds, dose_text, steps, cue, error_to_avoid, feel, demo_url) VALUES
 (201,2,'WARMUP',1,'Cercles de chevilles',1,10,TRUE,NULL,NULL,NULL,NULL,'10 / sens / pied',
  '["Assis ou debout, lève un pied.","Dessine des cercles lents avec la pointe."]'::jsonb,
  NULL,NULL,'Cheville qui se délie.','https://www.youtube.com/results?search_query=ankle+circles+mobility+exercise+tutorial'),
 (202,2,'WARMUP',2,'Flexion / pointe de pied',1,15,TRUE,NULL,NULL,NULL,NULL,'15 / pied',
  '["Pointe le pied loin, puis ramène les orteils vers toi à fond."]'::jsonb,
  'Va au bout de chaque amplitude.',NULL,'Tibialis et mollet qui s''activent.','https://www.youtube.com/results?search_query=ankle+dorsiflexion+plantarflexion+exercise+tutorial'),
 (203,2,'MAIN',1,'Tibialis raises',3,20,FALSE,NULL,NULL,NULL,45,'3 × 15-20',
  '["Dos contre un mur, talons à ~20 cm du mur.","Garde les talons au sol, lève les pointes de pieds le plus haut possible.","Descends lentement."]'::jsonb,
  'L''exo clé contre la périostite : contrôle la descente.','Plier les genoux ou s''aider d''un élan.','Brûlure à l''avant du tibia (muscle, pas l''os).','https://www.youtube.com/results?search_query=tibialis+raises+wall+exercise+tutorial'),
 (204,2,'MAIN',2,'Marche sur les talons',2,NULL,FALSE,30,NULL,NULL,30,'2 × 30 s',
  '["Lève les pointes de pieds et marche uniquement sur les talons."]'::jsonb,
  'Petits pas, pointes bien relevées.',NULL,'Avant du tibia qui travaille.','https://www.youtube.com/results?search_query=heel+walks+tibialis+exercise+tutorial'),
 (205,2,'MAIN',3,'Mollets debout (descente lente)',3,12,FALSE,NULL,3,NULL,45,'3 × 12',
  '["Monte sur la pointe des pieds.","Descends en 3 secondes, contrôlé."]'::jsonb,
  'La phase lente de descente est la plus importante.','Rebondir en bas.','Mollets sous tension.','https://www.youtube.com/results?search_query=slow+eccentric+calf+raises+exercise+tutorial'),
 (206,2,'MAIN',4,'Dorsiflexion genou-au-mur',1,8,TRUE,NULL,NULL,NULL,NULL,'8 /c',
  '["Pied à ~10 cm d''un mur, avance le genou vers le mur sans décoller le talon.","Recule le pied si tu touches trop facilement."]'::jsonb,
  'Cherche l''amplitude, pas la force.',NULL,'Étirement profond dans la cheville.','https://www.youtube.com/results?search_query=knee+to+wall+ankle+mobility+exercise+tutorial'),
 (207,2,'MAIN',5,'Étirement mollet (gastroc + soléaire)',1,NULL,TRUE,30,NULL,NULL,NULL,'30 s /c chaque',
  '["Jambe tendue contre un mur = gastrocnémien (haut du mollet).","Puis genou légèrement fléchi = soléaire (bas du mollet)."]'::jsonb,
  'Talon toujours au sol.',NULL,'Étirement le long du mollet.','https://www.youtube.com/results?search_query=calf+stretch+wall+gastrocnemius+soleus+exercise+tutorial'),
 (208,2,'COOLDOWN',1,'Auto-massage tibia/mollet (optionnel)',NULL,NULL,FALSE,NULL,NULL,60,NULL,'1 min',
  '["Avec un rouleau ou une balle, masse doucement le mollet et le bord du tibia."]'::jsonb,
  'Évite d''appuyer fort directement sur l''os douloureux.',NULL,'Relâchement, jamais de douleur vive.','https://www.youtube.com/results?search_query=calf+foam+rolling+exercise+tutorial');

-- =================== MERCREDI — Dos haut & Épaules ===================
INSERT INTO exercise (id, routine_day_id, phase, order_in_phase, name, sets, reps, reps_per_side, hold_seconds, tempo_down, duration_seconds, recovery_seconds, dose_text, steps, cue, error_to_avoid, feel, demo_url) VALUES
 (301,3,'WARMUP',1,'Cat-cow',1,8,FALSE,NULL,NULL,NULL,NULL,'8',
  '["À quatre pattes.","Inspire : creuse le dos, regard vers le haut.","Expire : arrondis le dos, menton vers la poitrine."]'::jsonb,
  'Mouvement vertèbre par vertèbre.',NULL,'Toute la colonne qui se mobilise.','https://www.youtube.com/results?search_query=cat+cow+stretch+exercise+tutorial'),
 (302,3,'WARMUP',2,'Cercles de bras',1,10,FALSE,NULL,NULL,NULL,NULL,'10 / sens',
  '["Debout, grands cercles avec les bras tendus.","Avant puis arrière."]'::jsonb,
  NULL,NULL,'Épaules qui chauffent.','https://www.youtube.com/results?search_query=arm+circles+warm+up+exercise+tutorial'),
 (303,3,'MAIN',1,'Thread the needle',1,8,TRUE,NULL,NULL,NULL,NULL,'8 /c',
  '["À quatre pattes, passe un bras sous le corps, épaule vers le sol.","Reviens en ouvrant ce bras vers le plafond."]'::jsonb,
  'Suis ta main du regard pour ouvrir le haut du dos.','Bouger le bassin au lieu du torse.','Rotation du haut du dos.','https://www.youtube.com/results?search_query=thread+the+needle+thoracic+exercise+tutorial'),
 (304,3,'MAIN',2,'Open book',1,8,TRUE,NULL,NULL,NULL,NULL,'8 /c',
  '["Allongé sur le côté, genoux pliés, bras tendus devant joints.","Ouvre le bras du dessus en suivant des yeux jusqu''à toucher le sol derrière."]'::jsonb,
  'Garde les genoux collés au sol.',NULL,'Ouverture de la poitrine et du dos.','https://www.youtube.com/results?search_query=open+book+thoracic+rotation+exercise+tutorial'),
 (305,3,'MAIN',3,'Extension thoracique (rouleau ou chaise)',1,8,FALSE,NULL,NULL,NULL,NULL,'8',
  '["Rouleau en travers du haut du dos (ou bord de chaise).","Mains derrière la tête, déroule vers l''arrière puis reviens."]'::jsonb,
  'Cible le haut du dos, pas les lombaires.','Cambrer le bas du dos.','Extension du haut du dos.','https://www.youtube.com/results?search_query=thoracic+extension+foam+roller+exercise+tutorial'),
 (306,3,'MAIN',4,'Shoulder pass-through',1,10,FALSE,NULL,NULL,NULL,NULL,'10',
  '["Bâton ou sangle, prise large.","Passe-le au-dessus de la tête vers l''arrière puis reviens devant."]'::jsonb,
  'Élargis la prise si c''est trop dur.','Plier les coudes.','Mobilité large des épaules.','https://www.youtube.com/results?search_query=shoulder+pass+through+stick+exercise+tutorial'),
 (307,3,'MAIN',5,'Étirement pec (cadre de porte)',1,NULL,TRUE,30,NULL,NULL,NULL,'30 s /c',
  '["Avant-bras contre le cadre, coude à hauteur d''épaule.","Avance d''un pas pour étirer le pectoral."]'::jsonb,
  'Buste droit, ne te penche pas.',NULL,'Étirement de la poitrine.','https://www.youtube.com/results?search_query=doorway+pec+stretch+exercise+tutorial'),
 (308,3,'COOLDOWN',1,'Posture de l''enfant (bras tendus)',NULL,NULL,FALSE,NULL,NULL,60,NULL,'1 min',
  '["À genoux, fesses vers les talons, bras tendus loin devant.","Pose le front, respire."]'::jsonb,
  NULL,NULL,'Dos et épaules qui se relâchent.','https://www.youtube.com/results?search_query=child+pose+stretch+exercise+tutorial');

-- =================== JEUDI — Chaîne postérieure & Ischios ===================
INSERT INTO exercise (id, routine_day_id, phase, order_in_phase, name, sets, reps, reps_per_side, hold_seconds, tempo_down, duration_seconds, recovery_seconds, dose_text, steps, cue, error_to_avoid, feel, demo_url) VALUES
 (401,4,'WARMUP',1,'Leg swings',1,10,TRUE,NULL,NULL,NULL,NULL,'10 / jambe',
  '["Main au mur, balance la jambe d''avant en arrière, relâchée."]'::jsonb,
  NULL,NULL,'Ischios qui se réveillent.','https://www.youtube.com/results?search_query=leg+swings+exercise+tutorial'),
 (402,4,'WARMUP',2,'Good morning à vide',1,10,FALSE,NULL,NULL,NULL,NULL,'10',
  '["Debout, mains sur la nuque, genoux souples.","Bascule le buste vers l''avant en gardant le dos plat, puis remonte."]'::jsonb,
  'Pousse les fesses vers l''arrière.','Arrondir le dos.','Étirement/activation des ischios.','https://www.youtube.com/results?search_query=bodyweight+good+morning+exercise+tutorial'),
 (403,4,'MAIN',1,'Roll-down debout',1,5,FALSE,NULL,NULL,NULL,NULL,'5',
  '["Debout, déroule la colonne vers le bas vertèbre par vertèbre.","Relâche la tête et les bras, puis remonte lentement."]'::jsonb,
  'Très lent, genoux légèrement souples.',NULL,'Toute la chaîne arrière qui s''allonge.','https://www.youtube.com/results?search_query=standing+roll+down+spine+exercise+tutorial'),
 (404,4,'MAIN',2,'Étirement ischios avec sangle',1,NULL,TRUE,45,NULL,NULL,NULL,'45 s /c',
  '["Allongé sur le dos, une sangle/serviette autour du pied.","Tends la jambe vers le plafond, tire doucement vers toi."]'::jsonb,
  'Garde l''autre jambe au sol si possible.','Plier le genou de la jambe étirée.','Arrière de la cuisse.','https://www.youtube.com/results?search_query=hamstring+stretch+strap+supine+exercise+tutorial'),
 (405,4,'MAIN',3,'Forward fold debout',NULL,NULL,FALSE,NULL,NULL,60,NULL,'1 min',
  '["Debout, penche-toi vers l''avant, mains vers le sol.","Genoux légèrement souples, relâche la nuque."]'::jsonb,
  'Cherche à ramener le ventre vers les cuisses, pas les mains vers le sol.',NULL,'Ischios et bas du dos.','https://www.youtube.com/results?search_query=standing+forward+fold+exercise+tutorial'),
 (406,4,'MAIN',4,'Glute bridge',1,12,FALSE,NULL,NULL,NULL,NULL,'12',
  '["Sur le dos, pieds à plat près des fesses.","Pousse dans les talons, monte le bassin, serre les fessiers en haut."]'::jsonb,
  'Ne cambre pas, c''est la fesse qui pousse.','Pousser avec le bas du dos.','Fessiers et ischios.','https://www.youtube.com/results?search_query=glute+bridge+exercise+tutorial'),
 (407,4,'MAIN',5,'Chien tête en bas',1,NULL,FALSE,45,NULL,NULL,NULL,'45 s',
  '["En V inversé, mains et pieds au sol, fesses vers le ciel.","Pousse les talons vers le sol."]'::jsonb,
  'Garde le dos long, quitte à plier un peu les genoux.',NULL,'Mollets, ischios, épaules.','https://www.youtube.com/results?search_query=downward+dog+exercise+tutorial'),
 (408,4,'COOLDOWN',1,'Jambes au mur',NULL,NULL,FALSE,NULL,NULL,120,NULL,'2 min',
  '["Allongé, fesses près du mur, jambes tendues à la verticale contre le mur.","Respire et relâche."]'::jsonb,
  NULL,NULL,'Détente complète, retour veineux.','https://www.youtube.com/results?search_query=legs+up+the+wall+exercise+tutorial');

-- =================== VENDREDI — Tibia & Mobilité globale ===================
INSERT INTO exercise (id, routine_day_id, phase, order_in_phase, name, sets, reps, reps_per_side, hold_seconds, tempo_down, duration_seconds, recovery_seconds, dose_text, steps, cue, error_to_avoid, feel, demo_url) VALUES
 (501,5,'WARMUP',1,'Cercles de chevilles + sautillements (2 pieds)',NULL,NULL,FALSE,NULL,NULL,120,NULL,'2 min',
  '["Cercles de chevilles, puis petits sautillements légers sur DEUX pieds."]'::jsonb,
  'Jamais sur un seul pied tant que le tibia tire.',NULL,'Chevilles et mollets réveillés.','https://www.youtube.com/results?search_query=ankle+warm+up+pogo+exercise+tutorial'),
 (502,5,'MAIN',1,'Tibialis raises',3,20,FALSE,NULL,NULL,NULL,45,'3 × 15-20',
  '["Dos au mur, talons au sol, lève les pointes le plus haut possible, descente lente."]'::jsonb,
  'L''exo central anti-périostite.','Prendre de l''élan.','Avant du tibia (muscle).','https://www.youtube.com/results?search_query=tibialis+raises+wall+exercise+tutorial'),
 (503,5,'MAIN',2,'Mollets excentriques',3,12,FALSE,NULL,3,NULL,45,'3 × 12',
  '["Monte sur la pointe, descends en 3 secondes."]'::jsonb,
  'Tout le travail est dans la descente.',NULL,'Mollets sous tension.','https://www.youtube.com/results?search_query=slow+eccentric+calf+raises+exercise+tutorial'),
 (504,5,'MAIN',3,'Dorsiflexion genou-au-mur',1,8,TRUE,NULL,NULL,NULL,NULL,'8 /c',
  '["Genou vers le mur sans décoller le talon."]'::jsonb,
  NULL,NULL,'Étirement de cheville.','https://www.youtube.com/results?search_query=knee+to+wall+ankle+mobility+exercise+tutorial'),
 (505,5,'MAIN',4,'Deep squat tenu + oscillations',NULL,NULL,FALSE,NULL,NULL,60,NULL,'1 min',
  '["Accroupi profond, talons au sol.","Fais de petites oscillations gauche-droite."]'::jsonb,
  'Pousse les genoux vers l''extérieur avec les coudes.',NULL,'Hanches et chevilles.','https://www.youtube.com/results?search_query=deep+squat+hold+mobility+exercise+tutorial'),
 (506,5,'MAIN',5,'World''s greatest stretch',1,5,TRUE,NULL,NULL,NULL,NULL,'5 /c',
  '["Grande fente avant.","Pose la main au sol côté pied avant, puis ouvre l''autre bras vers le ciel en rotation.","Reviens et change de côté."]'::jsonb,
  'Le combo mobilité le plus complet.',NULL,'Hanches, dos, épaules en une fois.','https://www.youtube.com/results?search_query=worlds+greatest+stretch+exercise+tutorial'),
 (507,5,'COOLDOWN',1,'Étirement mollets',1,NULL,TRUE,30,NULL,NULL,NULL,'30 s /c chaque',
  '["Gastroc jambe tendue, puis soléaire genou fléchi, talon au sol."]'::jsonb,
  NULL,NULL,'Étirement du mollet.','https://www.youtube.com/results?search_query=calf+stretch+wall+exercise+tutorial');

-- =================== DIMANCHE — Flow souplesse globale ===================
INSERT INTO exercise (id, routine_day_id, phase, order_in_phase, name, sets, reps, reps_per_side, hold_seconds, tempo_down, duration_seconds, recovery_seconds, dose_text, steps, cue, error_to_avoid, feel, demo_url) VALUES
 (701,7,'WARMUP',1,'Réveil articulaire complet',NULL,NULL,FALSE,NULL,NULL,120,NULL,'2 min',
  '["Enchaîne cercles de chevilles, hanches, épaules, nuque.","Quelques cat-cow."]'::jsonb,
  NULL,NULL,'Tout le corps qui se met en route.','https://www.youtube.com/results?search_query=full+body+joint+warm+up+exercise+tutorial'),
 (702,7,'MAIN',1,'World''s greatest stretch',1,5,TRUE,NULL,NULL,NULL,NULL,'5 /c',
  '["Fente avant, main au sol, ouvre l''autre bras en rotation."]'::jsonb,
  NULL,NULL,'Hanches, dos, épaules.','https://www.youtube.com/results?search_query=worlds+greatest+stretch+exercise+tutorial'),
 (703,7,'MAIN',2,'Deep squat + rotation thoracique',1,8,FALSE,NULL,NULL,NULL,NULL,'8',
  '["En squat profond, pose une main au sol et ouvre l''autre bras vers le ciel.","Alterne les côtés."]'::jsonb,
  'Reste bas pendant la rotation.',NULL,'Hanches + haut du dos.','https://www.youtube.com/results?search_query=deep+squat+thoracic+rotation+exercise+tutorial'),
 (704,7,'MAIN',3,'Pigeon',1,NULL,TRUE,45,NULL,NULL,NULL,'45 s /c',
  '["Tibia avant replié, jambe arrière tendue, buste qui avance."]'::jsonb,
  NULL,NULL,'Fessier.','https://www.youtube.com/results?search_query=pigeon+pose+stretch+exercise+tutorial'),
 (705,7,'MAIN',4,'Forward fold',NULL,NULL,FALSE,NULL,NULL,60,NULL,'1 min',
  '["Penché en avant, relâche la nuque, genoux souples."]'::jsonb,
  NULL,NULL,'Ischios et dos.','https://www.youtube.com/results?search_query=standing+forward+fold+exercise+tutorial'),
 (706,7,'MAIN',5,'90/90 hip switches',1,8,TRUE,NULL,NULL,NULL,NULL,'8 /c',
  '["Assis, jambes en équerre, pivote d''un côté à l''autre."]'::jsonb,
  NULL,NULL,'Rotation des hanches.','https://www.youtube.com/results?search_query=90+90+hip+switch+exercise+tutorial'),
 (707,7,'MAIN',6,'Cobra / extension douce',1,NULL,FALSE,30,NULL,NULL,NULL,'30 s',
  '["Allongé sur le ventre, mains sous les épaules, monte le buste en gardant le bassin au sol."]'::jsonb,
  'Épaules basses, sans forcer les lombaires.',NULL,'Ouverture de l''avant du corps.','https://www.youtube.com/results?search_query=cobra+stretch+exercise+tutorial'),
 (708,7,'COOLDOWN',1,'Deep squat hold',NULL,NULL,FALSE,NULL,NULL,90,NULL,'1 à 2 min',
  '["Accroupi profond, respire et relâche."]'::jsonb,
  NULL,NULL,'Détente des hanches.','https://www.youtube.com/results?search_query=deep+squat+hold+mobility+exercise+tutorial');

-- Dose affichée pour le finisher tibia (bonus, créé en V3)
UPDATE exercise SET dose_text = '3 × 15-20' WHERE id = 900;
