import { CopyIcon, TrashIcon } from '@phosphor-icons/react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { env, shortUrlHost } from '../env'
import { deleteLink, type Link } from '../lib/api'
import { IconButton } from './ui/icon-button'
import { Spinner } from './ui/spinner'

interface LinkItemProps {
  link: Link
  onNotice: (message: string) => void
  onError: (message: string) => void
}

export function LinkItem({ link, onNotice, onError }: LinkItemProps) {
  const queryClient = useQueryClient()
  const shortUrl = `${env.frontendUrl}/${link.shortCode}`

  const { mutate: removeLink, isPending: isDeleting } = useMutation({
    mutationFn: () => deleteLink(link.id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['links'] })
      onNotice(`O link ${link.shortCode} foi removido.`)
    },
    onError: error =>
      onError(error instanceof Error ? error.message : 'Erro ao remover link.'),
  })

  function handleDelete() {
    if (
      window.confirm(`Você realmente quer apagar o link ${link.shortCode}?`)
    ) {
      removeLink()
    }
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(shortUrl)
      onNotice(
        `O link ${link.shortCode} foi copiado para a área de transferência.`
      )
    } catch {
      onError('Não foi possível copiar o link.')
    }
  }

  return (
    <li
      className="flex items-center gap-4 border-t border-gray-200 py-3 md:gap-5 md:py-4"
      aria-busy={isDeleting}
    >
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <a
          href={shortUrl}
          target="_blank"
          rel="noreferrer"
          className="truncate text-md text-blue-base hover:underline"
        >
          {shortUrlHost}/{link.shortCode}
        </a>
        <span className="truncate text-sm text-gray-500">
          {link.originalUrl}
        </span>
      </div>

      <span className="shrink-0 text-sm text-gray-500">
        {link.accessCount} {link.accessCount === 1 ? 'acesso' : 'acessos'}
      </span>

      <div className="flex shrink-0 gap-1">
        <IconButton aria-label="Copiar link" onClick={handleCopy}>
          <CopyIcon />
        </IconButton>
        <IconButton
          aria-label="Remover link"
          onClick={handleDelete}
          disabled={isDeleting}
        >
          {isDeleting ? <Spinner /> : <TrashIcon />}
        </IconButton>
      </div>
    </li>
  )
}
