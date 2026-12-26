import { RichText } from '@payloadcms/richtext-lexical/react'
import type { ComponentProps } from 'react'

type RichContentProps = { data: ComponentProps<typeof RichText>['data'] }

/** Text written in the admin, in the site's type styles. */
export function RichContent({ data }: RichContentProps) {
  return <RichText data={data} className="rich-text max-w-[70ch]" />
}
