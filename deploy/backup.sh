#!/bin/bash
# Complete backup: PostgreSQL dump (accounts, content, history) + all media originals, checksummed.
# Run by nataa-backup.timer every night; safe to run by hand:  sudo -u nataa /opt/nataa/deploy/backup.sh
set -euo pipefail
umask 077
set -a; . "${NATAA_ENV:-/etc/nataa/nataa.env}"; set +a
HERE="$(dirname "$(readlink -f "$0")")"
DIR="${BACKUP_DIR:-/srv/nataa/backups}"; KEEP="${BACKUP_KEEP:-14}"
STAMP="$(date -u +%Y%m%dT%H%M%SZ)"; NAME="nataa-$STAMP"
mkdir -p "$DIR"
(cd "$HERE/../cms" && node cli.mjs backup "$DIR/$NAME" >/dev/null)
tar -C "$DIR" -czf "$DIR/$NAME.tar.gz" "$NAME"
rm -rf "${DIR:?}/$NAME"
# keep only the newest $KEEP archives
ls -1t "$DIR"/nataa-*.tar.gz | tail -n +"$((KEEP + 1))" | xargs -r rm -f
if [ -n "${BACKUP_RSYNC_TARGET:-}" ]; then
  rsync -a --delete "$DIR"/ "$BACKUP_RSYNC_TARGET"/
  echo "Backup $NAME.tar.gz written and copied to $BACKUP_RSYNC_TARGET"
else
  echo "Backup $NAME.tar.gz written (no second copy configured: set BACKUP_RSYNC_TARGET)"
fi
