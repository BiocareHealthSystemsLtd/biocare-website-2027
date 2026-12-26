import * as migration_20261226_163000_initial from './20261226_163000_initial';
import * as migration_20261226_175140_content_collections from './20261226_175140_content_collections';
import * as migration_20261226_181955_search_extension from './20261226_181955_search_extension';
import * as migration_20261226_185947_enquiry_details from './20261226_185947_enquiry_details';
import * as migration_20261226_224726_content_pages from './20261226_224726_content_pages';

export const migrations = [
  {
    up: migration_20261226_163000_initial.up,
    down: migration_20261226_163000_initial.down,
    name: '20261226_163000_initial',
  },
  {
    up: migration_20261226_175140_content_collections.up,
    down: migration_20261226_175140_content_collections.down,
    name: '20261226_175140_content_collections',
  },
  {
    up: migration_20261226_181955_search_extension.up,
    down: migration_20261226_181955_search_extension.down,
    name: '20261226_181955_search_extension',
  },
  {
    up: migration_20261226_185947_enquiry_details.up,
    down: migration_20261226_185947_enquiry_details.down,
    name: '20261226_185947_enquiry_details',
  },
  {
    up: migration_20261226_224726_content_pages.up,
    down: migration_20261226_224726_content_pages.down,
    name: '20261226_224726_content_pages'
  },
];
