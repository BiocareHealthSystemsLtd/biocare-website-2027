import * as migration_20261226_163000_initial from './20261226_163000_initial';
import * as migration_20261226_175140_content_collections from './20261226_175140_content_collections';

export const migrations = [
  {
    up: migration_20261226_163000_initial.up,
    down: migration_20261226_163000_initial.down,
    name: '20261226_163000_initial',
  },
  {
    up: migration_20261226_175140_content_collections.up,
    down: migration_20261226_175140_content_collections.down,
    name: '20261226_175140_content_collections'
  },
];
