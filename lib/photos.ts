import type { Category } from '@/payload-types'

/** A background photograph. Sources and licences are in docs/photo-credits.md. */
export type Scene = { src: string; credit?: { text: string; href: string } }

const scene = (name: string): Scene => ({ src: `/photos/scenes/${name}.webp` })

export const scenes = {
  lab: scene('lab'),
  theatre: scene('theatre'),
  microscopes: scene('microscopes'),
  tubes: scene('tubes'),
  xray: scene('xray'),
  ward: scene('ward'),
  room: scene('room'),
  dental: scene('dental'),
  nairobi: {
    ...scene('nairobi'),
    credit: {
      text: 'Photo of Nairobi: Cynthia Omondi, CC BY 4.0',
      href: 'https://commons.wikimedia.org/wiki/File:Skyline_of_Nairobi_06.jpg',
    },
  },
} satisfies Record<string, Scene>

export type Department = NonNullable<Category['department']>

export const departmentScenes: Record<Department, Scene> = {
  laboratory: scenes.microscopes,
  imaging: scenes.xray,
  'theatre-icu': scenes.theatre,
  maternity: scenes.room,
  furniture: scenes.ward,
  dental: scenes.dental,
}

const subjects: [RegExp, Scene][] = [
  [/dental/, scenes.dental],
  [/hematology|laborator|\blab\b/, scenes.microscopes],
  [/x-ray|imaging|ultrasound/, scenes.xray],
  [/maternity|labour/, scenes.room],
  [/glucose|cgm/, scenes.room],
  [/theatre|autoclave|price/, scenes.theatre],
  [/furniture|ward|clinic/, scenes.ward],
  [/wholesale|supplies|refrigerator/, scenes.tubes],
]

/** A picture that suits an article or package, from the words in its address. */
export const sceneForSlug = (slug: string): Scene =>
  subjects.find(([words]) => words.test(slug))?.[1] ?? scenes.lab
