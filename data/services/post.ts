import 'server-only'

import { prisma } from '@/db'
import { PostResult } from '@/types'

export async function getPosts(): Promise<PostResult> {
  const [posts] = await Promise.all([
    prisma.post.findMany({
      orderBy: { name: 'asc' },
    }),
  ])

  return { posts }
}
