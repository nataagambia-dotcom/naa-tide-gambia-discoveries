BEGIN;
SET search_path TO nataa_cms;
-- Stage 2: which collections the public website reads from this database's published copy.
ALTER TABLE documents ADD COLUMN IF NOT EXISTS live boolean NOT NULL DEFAULT false;
CREATE TABLE IF NOT EXISTS releases(version text PRIMARY KEY, collections jsonb NOT NULL, bytes bigint NOT NULL DEFAULT 0, actor_id uuid REFERENCES users(id), created_at timestamptz NOT NULL DEFAULT now());
-- Stage 3: media the owner allows on public pages, page SEO, stored translations.
ALTER TABLE media ADD COLUMN IF NOT EXISTS public boolean NOT NULL DEFAULT false;
INSERT INTO documents(collection,title,original,draft,published) VALUES('site-seo','Site SEO','[]','[]','[]') ON CONFLICT DO NOTHING;
CREATE TABLE IF NOT EXISTS translations(id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY, collection text NOT NULL REFERENCES documents(collection), path_key text NOT NULL, path jsonb NOT NULL, lang text NOT NULL, value jsonb, source_sha256 text NOT NULL, status text NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','approved')), updated_at timestamptz NOT NULL DEFAULT now(), updated_by uuid REFERENCES users(id), UNIQUE(collection,path_key,lang));
-- Stage 4: AI settings, proposals awaiting a person's decision, conversations and usage.
CREATE TABLE IF NOT EXISTS settings(key text PRIMARY KEY, value jsonb NOT NULL, updated_at timestamptz NOT NULL DEFAULT now(), updated_by uuid REFERENCES users(id));
CREATE TABLE IF NOT EXISTS proposals(id uuid PRIMARY KEY, kind text NOT NULL CHECK(kind IN ('edit','create','translation')), collection text NOT NULL REFERENCES documents(collection), path jsonb NOT NULL, before jsonb, after jsonb, summary text NOT NULL, detail jsonb NOT NULL DEFAULT '{}', status text NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','rejected')), conversation uuid, created_by uuid REFERENCES users(id), created_at timestamptz NOT NULL DEFAULT now(), decided_by uuid REFERENCES users(id), decided_at timestamptz, note text);
CREATE INDEX IF NOT EXISTS proposals_status ON proposals(status,created_at DESC);
CREATE TABLE IF NOT EXISTS ai_messages(id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY, conversation uuid NOT NULL, user_id uuid REFERENCES users(id), role text NOT NULL CHECK(role IN ('user','assistant')), content jsonb NOT NULL, created_at timestamptz NOT NULL DEFAULT now());
CREATE INDEX IF NOT EXISTS ai_messages_conversation ON ai_messages(conversation,id);
CREATE TABLE IF NOT EXISTS ai_usage(id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY, user_id uuid REFERENCES users(id), purpose text NOT NULL, provider text NOT NULL, model text NOT NULL, input_tokens integer NOT NULL DEFAULT 0, output_tokens integer NOT NULL DEFAULT 0, cost_usd numeric(12,6) NOT NULL DEFAULT 0, created_at timestamptz NOT NULL DEFAULT now());
CREATE INDEX IF NOT EXISTS ai_usage_time ON ai_usage(created_at);
INSERT INTO migrations(version) VALUES(4) ON CONFLICT DO NOTHING;
COMMIT;
