BEGIN;
SET search_path TO nataa_cms;
-- Which private store holds each snapshot, so retention and restore never guess. Existing rows were written to the private bucket.
ALTER TABLE backups ADD COLUMN IF NOT EXISTS storage text CHECK(storage IN ('file','object'));
UPDATE backups SET storage='object' WHERE storage IS NULL;
ALTER TABLE backups ALTER COLUMN storage SET NOT NULL;
INSERT INTO migrations(version) VALUES(3) ON CONFLICT DO NOTHING;
COMMIT;
