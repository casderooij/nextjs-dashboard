import { ReactNode } from 'react'
import { cn } from '@/utils/cn'

interface CardProps {
  className?: string
  children: ReactNode
}

export function Card({ className, children }: CardProps) {
  return (
    <div
      className={cn(
        'hover:border-accent/40 rounded-xl border border-gray-200 bg-gray-50 p-6 shadow-sm transition-all duration-200 hover:shadow-lg',
        className,
      )}
    >
      {children}
    </div>
  )
}
