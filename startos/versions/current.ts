import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.5.1:21',
  releaseNotes: {
    en_US: 'Fixes a hang when stopping or updating Bitcoin Explorer.',
    es_ES:
      'Corrige un bloqueo que podía impedir detener o actualizar Bitcoin Explorer.',
    de_DE:
      'Behebt einen Fehler, durch den Bitcoin Explorer beim Stoppen oder Aktualisieren hängen bleiben konnte.',
    pl_PL:
      'Naprawia błąd, który mógł blokować zatrzymanie lub aktualizację Bitcoin Explorer.',
    fr_FR:
      "Corrige un blocage qui pouvait empêcher l'arrêt ou la mise à jour de Bitcoin Explorer.",
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
