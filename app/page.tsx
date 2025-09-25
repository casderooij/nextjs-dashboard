import { PostList } from '@/components/PostList'
import { getPosts } from '@/data/services/post'

export default function Home() {
  const posts = getPosts()

  return (
    <main className="p-6">
      <PostList postsPromise={posts} />
    </main>
  )
}
