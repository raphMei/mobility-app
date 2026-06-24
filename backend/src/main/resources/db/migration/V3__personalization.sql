-- Personnalisation légère : exercices "bonus" non rattachés à un jour fixe.
-- Ils sont injectés dans la séance du jour selon le profil (ex. douleur tibia).

ALTER TABLE exercise ALTER COLUMN routine_day_id DROP NOT NULL;

INSERT INTO exercise
 (id, routine_day_id, phase, order_in_phase, name, sets, reps, reps_per_side, hold_seconds, recovery_seconds, description, steps, cue, error_to_avoid, feel) VALUES
 (900, NULL, 'COOLDOWN', 99, 'Soin tibia (bonus périostite)', 3, 20, FALSE, NULL, 30,
  'Renforcement ciblé du tibial antérieur, ajouté parce que tu as signalé une gêne au tibia.',
  '["Dos au mur, talons à ~15cm","Lève les orteils le plus haut possible vers les tibias","Descente lente et contrôlée"]'::jsonb,
  'Amplitude complète, descente très lente.', 'Aller trop vite et perdre l''amplitude.',
  'Brûlure contrôlée sur l''avant du tibia — c''est le but.');
