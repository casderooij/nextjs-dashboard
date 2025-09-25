import { Post } from '@prisma/client'
import { Card } from '@/components/Card'

interface PostCardProps {
  post: Post
}

export function PostCard({ post }: PostCardProps) {
  return (
    <Card>
      <h2>{post.name}</h2>
    </Card>
  )
}
