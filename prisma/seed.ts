import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const POSTS = [
  {
    name: 'First post',
  },
  {
    name: 'Second post',
  },
  {
    name: 'Third post',
  },
  {
    name: 'Fourth post',
  },
  {
    name: 'Fifth post',
  },
]

async function seed() {
  await prisma.post.deleteMany({})
  console.info('[SEED] Deleted all existing post records')

  await Promise.all(
    POSTS.map((post) => {
      return prisma.post.create({
        data: {
          name: post.name,
        },
      })
    }),
  )
    .then(() => {
      return console.info('[SEED] Successfully created post records')
    })
    .catch((error) => {
      return console.error('[SEED] Failed to create post records', error)
    })
}

seed()
