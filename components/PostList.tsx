import { PostResult } from '@/types'
import { Suspense } from 'react'
import { PostGrid } from '@/components/PostGrid'

interface PostListProps {
  postsPromise: Promise<PostResult>
}

export function PostList({ postsPromise }: PostListProps) {
  return (
    <Suspense>
      <PostGrid postsPromise={postsPromise} />
    </Suspense>
  )
}
