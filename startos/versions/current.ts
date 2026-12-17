import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'
import { envFile } from '../fileModels/_env'
import { sdk } from '../sdk'

export const current = VersionInfo.of({
  version: '3.5.1:21',
  releaseNotes: {
    en_US:
      'Fixes a hang when stopping or updating Bitcoin Explorer. The bundled Valkey cache is on by default on new installs.',
    es_ES:
      'Corrige un bloqueo que podía impedir detener o actualizar Bitcoin Explorer. La caché Valkey incluida está activada de forma predeterminada en las instalaciones nuevas.',
    de_DE:
      'Behebt einen Fehler, durch den Bitcoin Explorer beim Stoppen oder Aktualisieren hängen bleiben konnte. Der mitgelieferte Valkey-Cache ist bei Neuinstallationen standardmäßig aktiviert.',
    pl_PL:
      'Naprawia błąd, który mógł blokować zatrzymanie lub aktualizację Bitcoin Explorer. Dołączona pamięć podręczna Valkey jest domyślnie włączona w nowych instalacjach.',
    fr_FR:
      "Corrige un blocage qui pouvait empêcher l'arrêt ou la mise à jour de Bitcoin Explorer. Le cache Valkey intégré est activé par défaut sur les nouvelles installations.",
  },
  migrations: {
    up: async ({ effects }) => {
      // Earlier releases left the key out to turn caching off.
      const raw = envFile.readData(
        (await sdk.volumes.main.readFile('.env', 'utf8')) as string,
      ) as Record<string, string>
      if (raw.BTCEXP_REDIS_URL === undefined) {
        await envFile.merge(effects, { BTCEXP_REDIS_URL: '' })
      }
    },
    down: IMPOSSIBLE,
  },
})
