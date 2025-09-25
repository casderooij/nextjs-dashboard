'use client'

import { PostResult } from '@/types'
import { use } from 'react'
import { PostCard } from './PostCard'

interface PostGridProps {
  postsPromise: Promise<PostResult>
}

export function PostGrid({ postsPromise }: PostGridProps) {
  const { posts } = use(postsPromise)

  return (
    <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  )
}
