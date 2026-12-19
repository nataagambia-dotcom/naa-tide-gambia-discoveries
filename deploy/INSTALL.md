# NaTAA Gambia — independent hosting guide

Everything runs on **one Linux server you rent and control**: the website, the management dashboard (CMS), PostgreSQL and the media files. No Lovable, Supabase or other platform service is needed once this guide is complete. The AI assistants stay **switched off**; you turn them on later from the dashboard.

```text
Visitors ──https──> nginx (ports 80/443, HTTPS certificate)
                      ├─ /__l5e/assets-v1/…  -> photo files on disk   (/srv/nataa/site-media)
                      └─ everything else     -> website + dashboard   (Node.js, private port 3000)
                                                   ├─ PostgreSQL 18   (same server, private)
                                                   └─ private files   (/srv/nataa/private)
Every night: database + media backup -> /srv/nataa/backups (+ optional copy to a second machine)
```

## 1. Hosting requirements

| Item | Requirement |
|---|---|
| Server type | A VPS (virtual private server) with full root access over SSH. Shared "web hosting" / cPanel plans without root access are **not** suitable. |
| Operating system | **Ubuntu Server 24.04 LTS**, 64-bit (the commands below are written for it). |
| Size | **2 vCPU, 4 GB RAM, 40 GB SSD** recommended. 1 vCPU / 2 GB RAM is the minimum to run it; the website process used about 120 MB of memory when idle in testing. |
| Network | One public IPv4 address. Ports 22 (SSH), 80 and 443 open; nothing else. |
| Software (installed in step 3) | Node.js 22 LTS, **PostgreSQL 18**, nginx, certbot (Let's Encrypt), unzip, rsync. |
| Domain | Access to the DNS settings of `nataagambia.com` at the company where the domain is registered. |
| Second backup location | Strongly recommended: any other machine or storage you control that accepts SSH/rsync. |
| Disk use today | Database about 20 MB, media about 100 MB stored twice (public copy + private originals), each nightly backup about 100 MB. |

PostgreSQL **18** is required for the first load because the supplied database backup was written by PostgreSQL 18 tools; an older `pg_restore` cannot read it.

Any reputable VPS company works (for example Hetzner, DigitalOcean, OVH, Contabo). Typical price for this size is roughly 5–15 US dollars a month; check the provider's current price list. Nothing has been bought for you.

## 2. What is in the package

Two files from your Lovable Files:

- `nataa-independent-deployment.zip` — unpacks to a folder `nataa/`:
  - `.output/` — the website and dashboard **already built** for a Node.js server (nothing to compile on the server).
  - `cms/` — dashboard service code and command-line tools.
  - `deploy/` — this guide, settings template, nginx site, service files, backup script.
  - `data/database/` — complete database backup (content, registry, history, your owner account). **Private: it contains your password hash.**
  - Full source code (`src/`, `public/`, `package.json` …) for future changes.
- `nataa-independent-media.zip` — unpacks to `nataa-media/`: the 305 original media files plus one extra photograph, 306 files.

Choose and write down privately before you start:

- a database password (letters and digits only, 24+ characters);
- the server's public IP address (shown by your VPS company).

Your dashboard sign-in stays the same email and password you use today.

## 3. Prepare the server

Connect: `ssh root@YOUR_SERVER_IP` (or a sudo user). Then:

```bash
sudo apt update && sudo apt -y upgrade
sudo apt install -y nginx certbot unzip rsync ufw curl ca-certificates

# Node.js 22
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs
node --version            # must print v22.x

# PostgreSQL 18 (official PostgreSQL repository)
sudo apt install -y postgresql-common
sudo /usr/share/postgresql-common/pgdg/apt.postgresql.org.sh -y
sudo apt install -y postgresql-18
pg_restore --version      # must print 18.x

# Firewall: SSH and web only
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw --force enable

# Automatic security updates
sudo apt install -y unattended-upgrades

# A dedicated, unprivileged account and the folders it uses
sudo adduser --system --group --home /srv/nataa --shell /usr/sbin/nologin nataa
sudo mkdir -p /srv/nataa/private /srv/nataa/site-media /srv/nataa/backups /srv/nataa/import /etc/nataa
sudo chown nataa:nataa /srv/nataa/private /srv/nataa/backups
sudo chmod 700 /srv/nataa/private /srv/nataa/backups
```

## 4. Upload and unpack

From your own computer (in the folder holding the two downloaded files):

```bash
scp nataa-independent-deployment.zip nataa-independent-media.zip root@YOUR_SERVER_IP:/root/
```

On the server:

```bash
sudo unzip -q /root/nataa-independent-deployment.zip -d /opt          # creates /opt/nataa
sudo unzip -q /root/nataa-independent-media.zip -d /srv/nataa/import   # creates /srv/nataa/import/nataa-media
sudo chmod +x /opt/nataa/deploy/cms /opt/nataa/deploy/backup.sh
cd /opt/nataa/cms && sudo npm install --omit=dev --no-audit --no-fund  # two libraries for the command-line tools
sudo chown -R nataa:nataa /opt/nataa/data /srv/nataa/import
```

## 5. Create the database

Replace `CHANGE_ME_DB_PASSWORD` with your database password:

```bash
sudo -u postgres psql -c "CREATE ROLE nataa_cms LOGIN PASSWORD 'CHANGE_ME_DB_PASSWORD'" \
                      -c "CREATE DATABASE nataa_cms OWNER nataa_cms"
```

PostgreSQL listens only on this server (`127.0.0.1`); leave it that way.

## 6. Private settings

```bash
sudo cp /opt/nataa/deploy/nataa.env.example /etc/nataa/nataa.env
sudo nano /etc/nataa/nataa.env        # put the same database password into CMS_DATABASE_URL
sudo chown root:nataa /etc/nataa/nataa.env && sudo chmod 640 /etc/nataa/nataa.env
```

Leave the three AI key lines commented out.

## 7. Load the database and the media

```bash
# 7a. Restore the database (works only into the new, empty database)
sudo -u nataa env CMS_RESTORE_CONFIRM=RESTORE_ISOLATED_DATABASE /opt/nataa/deploy/cms restore /opt/nataa/data/database
sudo -u nataa /opt/nataa/deploy/cms migrate
sudo -u nataa /opt/nataa/deploy/cms verify          # expect "ok": true

# 7b. Private media originals for the dashboard
sudo -u nataa /opt/nataa/deploy/cms media-attach /srv/nataa/import/nataa-media   # expect attached 305, missing []
sudo -u nataa /opt/nataa/deploy/cms media-verify                                  # expect valid 305, errors []

# 7c. Public photo folder for the website
sudo node /opt/nataa/deploy/site-media.mjs /srv/nataa/import/nataa-media /srv/nataa/site-media   # expect copied 306, problems []
sudo chmod -R a+rX /srv/nataa/site-media

# 7d. Write the published content for the website
sudo -u nataa /opt/nataa/deploy/cms release
```

Each command prints a short result; stop and keep the output if any of them reports an error.

## 8. Start the website

```bash
sudo cp /opt/nataa/deploy/nataa-web.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now nataa-web
sudo systemctl status nataa-web --no-pager          # "active (running)"
curl -sI http://127.0.0.1:3000/ | head -n 1         # HTTP/1.1 200
```

The site is now running privately on the server. The next two steps make it public.

## 9. Point www.nataagambia.com to the server

Sign in where `nataagambia.com` is registered and open its **DNS settings**:

| Type | Name / Host | Value | TTL |
|---|---|---|---|
| A | `@` (the bare domain) | YOUR_SERVER_IP | 3600 or "automatic" |
| A | `www` | YOUR_SERVER_IP | 3600 or "automatic" |

- Remove any **other** A, AAAA or CNAME records for `@` and `www` (old website, parking page), otherwise visitors land in two places.
- Do **not** touch MX and TXT records: those carry your email.
- If the domain currently shows another website, that site stops being reachable at this address once the change spreads.

Wait until both names answer with your server's address (minutes to a few hours):

```bash
dig +short www.nataagambia.com
dig +short nataagambia.com
```

## 10. HTTPS

Only after step 9 shows your server's IP:

```bash
# Free Let's Encrypt certificate for both names; renewal reloads nginx
sudo certbot certonly --webroot -w /var/www/html \
     -d www.nataagambia.com -d nataagambia.com \
     --deploy-hook "systemctl reload nginx"

# Put the NaTAA site in place of nginx's default page
sudo cp /opt/nataa/deploy/nginx-nataagambia.conf /etc/nginx/sites-available/nataagambia
sudo ln -sf /etc/nginx/sites-available/nataagambia /etc/nginx/sites-enabled/nataagambia
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t && sudo systemctl reload nginx
```

certbot asks once for an email address and agreement to Let's Encrypt's terms. It installs its own timer and renews the certificate automatically; check with `sudo certbot renew --dry-run`.

Result: `http://…` and `https://nataagambia.com` both redirect to **https://www.nataagambia.com**.

## 11. Automatic backups

```bash
sudo cp /opt/nataa/deploy/nataa-backup.service /opt/nataa/deploy/nataa-backup.timer /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now nataa-backup.timer
sudo systemctl start nataa-backup.service            # take the first backup now
sudo journalctl -u nataa-backup.service -n 5 --no-pager
sudo ls -lh /srv/nataa/backups
```

- Runs every night around 02:30 UTC. Each archive `nataa-<date>.tar.gz` holds a standard PostgreSQL dump plus every media original, with checksums. The newest 14 are kept (`BACKUP_KEEP`).
- **A backup on the same server does not protect you if the server is lost.** Set `BACKUP_RSYNC_TARGET` in `/etc/nataa/nataa.env` to a second machine (for example `backup@other-host:/backups/nataa`) and give user `nataa` an SSH key for it; the script then copies every archive there. Alternatively download archives regularly with `scp`.
- Archives contain account password hashes. Keep them private.

**Restoring** (rehearse once on a spare server): install as in steps 3–6 with a new empty database, unpack one archive with `tar -xzf`, then run step 7a pointing to the unpacked folder, followed by `migrate`, `verify`, `media-verify` and `release`. The restore refuses to run on a database that already holds the CMS, so it cannot overwrite live data by accident. If the photo folder is also lost, repeat step 7c from `nataa-independent-media.zip`.

## 12. Final checks

1. `https://www.nataagambia.com` shows the homepage with a padlock; photos load.
2. `https://nataagambia.com` and `http://www.nataagambia.com` redirect to the address above.
3. `https://www.nataagambia.com/admin` — sign in with your owner email and password; 32 collections are listed.
4. In the dashboard, save a small draft change in any collection, then discard or revert it.
5. In the dashboard media library, upload one test image, then download it again.
6. **AI assistant** screen shows "switched off". Leave it so.
7. `sudo systemctl status nataa-web nataa-backup.timer --no-pager` — both active.
8. After the checks, remove the import copies: `sudo rm -rf /srv/nataa/import /opt/nataa/data /root/nataa-independent-*.zip` (keep your own copies of the two zip files somewhere safe and private).

## 13. Day-to-day

| Task | Command |
|---|---|
| Restart the website | `sudo systemctl restart nataa-web` |
| Website log | `sudo journalctl -u nataa-web -n 100 --no-pager` |
| Backup now | `sudo systemctl start nataa-backup.service` |
| Export all published content as files | `sudo -u nataa /opt/nataa/deploy/cms export-published /srv/nataa/backups/published-export` |
| Change a setting | edit `/etc/nataa/nataa.env`, then restart the website |

- **Publishing content** from the dashboard reaches visitors within about 15 seconds. Until the next restart the server sends those pages in a lighter form that finishes loading in the browser; run "Restart the website" after a large publication so search engines and link previews receive the complete new page.
- **Visitor assistant ("Ask NaTAA")**: on this server it has no AI connection, so the chat button answers "The assistant could not answer right now" until you switch it on.
- **Switching AI on later**: add one key line (for example `OPENAI_API_KEY=…`) to `/etc/nataa/nataa.env`, restart the website, then in the dashboard open **AI assistant**, choose provider and model, set the monthly limits and switch it on. The visitor assistant has its own switch and limit on the same screen.
- **Code changes** (new features made later): on a computer with Bun installed run `bun install` then `NITRO_PRESET=node-server bun run build` in the source folder, replace `/opt/nataa/.output` with the new `.output` folder and restart the website. Content changes never need this.
- **Operating system updates**: security updates install automatically; reboot when Ubuntu asks.

## 14. What was rehearsed, and what was not

Rehearsed on a test installation built from exactly these two zip files (Node.js 22, PostgreSQL 18, nginx in front with a self-signed test certificate): database restore, content verification (31 of 31 source collections), 305 media originals with checksums, the public photo folder, redirects to `https://www.nataagambia.com`, website pages and photos in a browser, owner sign-in and staying signed in, a dashboard change, a media upload to disk storage, sign-in throttling, the AI screen showing "switched off", the backup script, and a restore of its archive into a second empty database (identical content fingerprint).

Not rehearsed, because they need your real server and domain: the Ubuntu package installation commands, the DNS change, the real Let's Encrypt certificate and its renewal, the systemd services and timer, the firewall, and the optional second backup copy (rsync). Rebuilding from source (`bun install`) outside Lovable was not tested; the supplied `.output` was built from this source.

After you have confirmed everything on your own server for a few weeks, the Supabase project and the Lovable publication are no longer needed by the site; removing them is your decision and is not part of this guide.
