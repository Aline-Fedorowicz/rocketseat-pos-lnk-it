import type { ComponentProps } from 'react'
import { tv } from 'tailwind-variants'

export const iconButton = tv({
  base: 'grid size-8 shrink-0 cursor-pointer place-items-center rounded border border-transparent bg-gray-200 text-gray-600 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-base enabled:hover:border-blue-base disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:size-4',
})

type IconButtonProps = ComponentProps<'button'> & {
  'aria-label': string
}

export function IconButton({
  className,
  type = 'button',
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      title={props['aria-label']}
      className={iconButton({ className })}
      {...props}
    />
  )
}
