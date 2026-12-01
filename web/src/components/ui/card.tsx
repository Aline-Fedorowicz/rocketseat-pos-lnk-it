import type { ComponentProps } from 'react'
import { tv, type VariantProps } from 'tailwind-variants'

export const card = tv({
  base: 'rounded-lg bg-gray-100',
  variants: {
    size: {
      default: 'p-6 md:p-8',
      feedback: 'px-5 py-12 md:px-12 md:py-16',
    },
  },
  defaultVariants: { size: 'default' },
})

type CardProps = ComponentProps<'section'> & VariantProps<typeof card>

export function Card({ className, size, ...props }: CardProps) {
  return <section className={card({ size, className })} {...props} />
}
