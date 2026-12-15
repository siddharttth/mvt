-- Which coordinator persona ("Asmi" or "Siddharth") looks after each patient.
-- (Added, then removed again in the next migration: the real coordinator is assigned later by the console.)
ALTER TABLE "User" ADD COLUMN "coordinatorPersona" TEXT;
