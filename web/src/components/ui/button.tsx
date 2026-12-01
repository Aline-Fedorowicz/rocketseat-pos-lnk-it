import type { ComponentProps } from 'react'
import { tv, type VariantProps } from 'tailwind-variants'

export const button = tv({
  base: 'inline-flex cursor-pointer items-center justify-center border border-transparent transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-base disabled:cursor-not-allowed disabled:opacity-50',
  variants: {
    variant: {
      primary:
        'h-12 w-full gap-2 rounded-lg bg-blue-base px-5 text-md text-white enabled:hover:bg-blue-dark',
      secondary:
        'h-8 gap-1.5 rounded bg-gray-200 px-2 text-sm font-semibold text-gray-500 enabled:hover:border-blue-base',
    },
  },
  defaultVariants: { variant: 'primary' },
})

type ButtonProps = ComponentProps<'button'> & VariantProps<typeof button>

export function Button({
  className,
  variant,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button type={type} className={button({ variant, className })} {...props} />
  )
}
