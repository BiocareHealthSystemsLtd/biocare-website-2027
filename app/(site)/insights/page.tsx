import { ArticleList } from '@/components/ArticleList'
import { Container } from '@/components/Container'
import { PageBanner } from '@/components/PageBanner'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { getPosts } from '@/lib/content/queries'
import { scenes } from '@/lib/photos'
import { pageMetadata } from '@/lib/seo/metadata'

export const metadata = pageMetadata({
  title: 'Buying and care guides for medical equipment in Kenya | Biocare',
  description:
    'Plain guides from Biocare on choosing, installing and looking after laboratory and hospital equipment in Kenya.',
  path: '/insights',
})

export default async function InsightsPage() {
  const posts = await getPosts()
  return (
    <>
      <PageBanner
        trail={[{ label: 'Articles', href: '/insights' }]}
        title="Buying and care guides"
        intro="How to choose, install and look after laboratory and hospital equipment."
        photo={scenes.lab}
      />
      <Container className="pb-8 md:pb-12">
        {posts.length ? (
          <ArticleList posts={posts} heading="h2" />
        ) : (
          <div className="flex flex-col items-start gap-4">
            <p>Our first guides are being checked by our engineers. Until then, ask us directly.</p>
            <WhatsAppButton message="Hello Biocare, I have a question about equipment: " />
          </div>
        )}
      </Container>
    </>
  )
}
