import * as migration_20261226_163000_initial from './20261226_163000_initial';

export const migrations = [
  {
    up: migration_20261226_163000_initial.up,
    down: migration_20261226_163000_initial.down,
    name: '20261226_163000_initial'
  },
];
