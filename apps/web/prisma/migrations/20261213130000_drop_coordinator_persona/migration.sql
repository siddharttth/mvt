-- The persona is only a greeting on the register and sign-in pages, not an account property.
ALTER TABLE "User" DROP COLUMN IF EXISTS "coordinatorPersona";
