BEGIN;
SET search_path TO nataa_cms;
-- Where an original's bytes live: 'file' = CMS_DATA_DIR/media/<local_name>; 'object' = private object storage key in local_name.
ALTER TABLE media ADD COLUMN IF NOT EXISTS storage text NOT NULL DEFAULT 'file' CHECK(storage IN ('file','object'));
CREATE TABLE IF NOT EXISTS backups(id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY, location text NOT NULL UNIQUE, files integer NOT NULL, bytes bigint NOT NULL, sha256 text NOT NULL, trigger text NOT NULL, actor_id uuid REFERENCES users(id), created_at timestamptz NOT NULL DEFAULT now());
INSERT INTO migrations(version) VALUES(2) ON CONFLICT DO NOTHING;
COMMIT;
