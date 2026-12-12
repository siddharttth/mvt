-- Phone numbers identify people (sign in by phone), so each one may belong to only one user.
-- NULLs stay allowed: staff accounts without a phone number are fine.
CREATE UNIQUE INDEX "User_phone_key" ON "User"("phone");
