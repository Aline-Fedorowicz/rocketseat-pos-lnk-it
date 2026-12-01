import { WarningIcon } from '@phosphor-icons/react'
import { type ComponentProps, useId } from 'react'

type InputProps = ComponentProps<'input'> & {
  label: string
  error?: string
  prefix?: string
}

export function Input({ label, error, prefix, id, ...props }: InputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const errorId = `${inputId}-error`

  return (
    <div className="group flex flex-col gap-2" data-error={!!error}>
      <label
        htmlFor={inputId}
        className="text-xs uppercase text-gray-500 transition-colors group-focus-within:font-bold group-focus-within:text-blue-base group-data-[error=true]:font-bold group-data-[error=true]:text-danger"
      >
        {label}
      </label>

      <div className="flex h-12 items-center rounded-lg border border-gray-300 px-4 transition-colors group-focus-within:border-blue-base group-focus-within:ring-[0.5px] group-focus-within:ring-blue-base group-data-[error=true]:border-danger group-data-[error=true]:ring-[0.5px] group-data-[error=true]:ring-danger">
        {prefix && (
          <span className="shrink-0 text-md font-normal text-gray-400">
            {prefix}
          </span>
        )}
        <input
          id={inputId}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          className="h-full w-full min-w-0 bg-transparent text-md font-normal text-gray-600 caret-blue-base outline-none placeholder:text-gray-400 disabled:cursor-not-allowed"
          {...props}
        />
      </div>

      {error && (
        <p
          id={errorId}
          role="alert"
          className="flex items-center gap-2 text-sm text-gray-500"
        >
          <WarningIcon className="size-4 shrink-0 text-danger" />
          {error}
        </p>
      )}
    </div>
  )
}
