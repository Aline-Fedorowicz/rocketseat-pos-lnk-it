import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { shortUrlHost } from '../env'
import { ApiError, createLink } from '../lib/api'
import { Button } from './ui/button'
import { Card } from './ui/card'
import { Input } from './ui/input'
import { Spinner } from './ui/spinner'

function isValidUrl(value: string) {
  try {
    const { hostname } = new URL(value)
    return !/\s/.test(value) && hostname.includes('.')
  } catch {
    return false
  }
}

const createLinkFormSchema = z.object({
  originalUrl: z
    .string()
    .trim()
    .min(1, 'Informe uma url válida.')
    .transform(url => (/^https?:\/\//i.test(url) ? url : `https://${url}`))
    .refine(isValidUrl, 'Informe uma url válida.'),
  shortCode: z
    .string()
    .trim()
    .min(3, 'O link encurtado deve ter pelo menos 3 caracteres.')
    .max(32, 'O link encurtado deve ter no máximo 32 caracteres.')
    .regex(
      /^[a-z0-9-]+$/,
      'Informe uma url minúscula e sem espaço/caracter especial.'
    ),
})

type CreateLinkFormInput = z.input<typeof createLinkFormSchema>
type CreateLinkFormData = z.output<typeof createLinkFormSchema>

interface CreateLinkFormProps {
  onCreated: (message: string) => void
}

export function CreateLinkForm({ onCreated }: CreateLinkFormProps) {
  const queryClient = useQueryClient()
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<CreateLinkFormInput, unknown, CreateLinkFormData>({
    resolver: zodResolver(createLinkFormSchema),
    defaultValues: { originalUrl: '', shortCode: '' },
  })

  const { mutateAsync, isPending } = useMutation({
    mutationFn: createLink,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['links'] }),
  })

  async function handleCreateLink(data: CreateLinkFormData) {
    try {
      await mutateAsync(data)
      reset()
      onCreated('Link criado com sucesso.')
    } catch (error) {
      if (error instanceof ApiError && error.status === 409) {
        setError('shortCode', { message: error.message })
        return
      }

      setError('root', {
        message:
          error instanceof Error ? error.message : 'Erro ao criar o link.',
      })
    }
  }

  return (
    <Card
      className="w-full lg:w-[380px] lg:shrink-0"
      aria-labelledby="new-link"
    >
      <form
        className="flex flex-col gap-5 md:gap-6"
        onSubmit={handleSubmit(handleCreateLink)}
        noValidate
      >
        <h1 id="new-link" className="text-lg">
          Novo link
        </h1>

        <div className="flex flex-col gap-4">
          <Input
            label="Link original"
            type="url"
            inputMode="url"
            placeholder="www.exemplo.com.br"
            error={errors.originalUrl?.message}
            disabled={isPending}
            {...register('originalUrl')}
          />
          <Input
            label="Link encurtado"
            prefix={`${shortUrlHost}/`}
            autoCapitalize="none"
            autoComplete="off"
            error={errors.shortCode?.message}
            disabled={isPending}
            {...register('shortCode')}
          />
        </div>

        {errors.root && (
          <p role="alert" className="text-sm text-danger">
            {errors.root.message}
          </p>
        )}

        <Button type="submit" disabled={isPending}>
          {isPending && <Spinner />}
          {isPending ? 'Salvando...' : 'Salvar link'}
        </Button>
      </form>
    </Card>
  )
}
