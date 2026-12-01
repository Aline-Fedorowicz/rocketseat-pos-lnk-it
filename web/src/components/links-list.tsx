import { DownloadSimpleIcon, LinkIcon } from '@phosphor-icons/react'
import { useInfiniteQuery, useMutation } from '@tanstack/react-query'
import { useEffect, useRef } from 'react'
import { exportLinks, listLinks, PAGE_SIZE } from '../lib/api'
import { LinkItem } from './link-item'
import { Button } from './ui/button'
import { Card } from './ui/card'
import { Spinner } from './ui/spinner'

interface LinksListProps {
  onNotice: (message: string) => void
  onError: (message: string) => void
}

export function LinksList({ onNotice, onError }: LinksListProps) {
  const loadMoreRef = useRef<HTMLDivElement>(null)

  const {
    data,
    error,
    isError,
    isLoading,
    isFetching,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ['links'],
    queryFn: ({ pageParam }) => listLinks(pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage, pages) =>
      pages.length * PAGE_SIZE < lastPage.total ? pages.length + 1 : undefined,
  })

  const links = data?.pages.flatMap(page => page.links) ?? []

  useEffect(() => {
    const target = loadMoreRef.current
    if (!target || !hasNextPage) return

    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting && !isFetchingNextPage) fetchNextPage()
    })
    observer.observe(target)
    return () => observer.disconnect()
  }, [hasNextPage, isFetchingNextPage, fetchNextPage])

  const { mutate: downloadCsv, isPending: isExporting } = useMutation({
    mutationFn: exportLinks,
    onSuccess: ({ reportUrl }) => {
      window.open(reportUrl, '_blank', 'noopener')
      onNotice('Relatório CSV gerado.')
    },
    onError: err =>
      onError(err instanceof Error ? err.message : 'Erro ao gerar o CSV.'),
  })

  return (
    <Card
      className="relative flex w-full flex-col gap-4 overflow-hidden md:gap-5"
      aria-labelledby="my-links"
      aria-busy={isFetching}
    >
      {isFetching && (
        <div className="absolute inset-x-0 top-0 h-1 overflow-hidden">
          <div className="h-full w-1/3 animate-loading-bar bg-blue-base" />
        </div>
      )}

      <header className="flex items-center justify-between gap-3">
        <h2 id="my-links" className="text-lg">
          Meus links
        </h2>
        <Button
          variant="secondary"
          onClick={() => downloadCsv()}
          disabled={isExporting || links.length === 0}
        >
          {isExporting ? (
            <Spinner />
          ) : (
            <DownloadSimpleIcon className="size-4" />
          )}
          Baixar CSV
        </Button>
      </header>

      {isLoading ? (
        <div className="flex flex-col items-center gap-3 border-t border-gray-200 pb-6 pt-8">
          <Spinner className="size-8 text-gray-400" />
          <span className="text-xs uppercase text-gray-500">
            Carregando links...
          </span>
        </div>
      ) : isError ? (
        <p
          role="alert"
          className="border-t border-gray-200 pt-4 text-sm text-danger"
        >
          {error instanceof Error ? error.message : 'Erro ao carregar links.'}
        </p>
      ) : links.length === 0 ? (
        <div className="flex flex-col items-center gap-3 border-t border-gray-200 pb-6 pt-8">
          <LinkIcon className="size-8 text-gray-400" />
          <span className="text-xs uppercase text-gray-500">
            Ainda não existem links cadastrados
          </span>
        </div>
      ) : (
        <div className="-mr-3 [scrollbar-color:theme(colors.blue.base)_transparent] [scrollbar-width:thin] overflow-y-auto pr-3 lg:max-h-[396px]">
          <ul>
            {links.map(link => (
              <LinkItem
                key={link.id}
                link={link}
                onNotice={onNotice}
                onError={onError}
              />
            ))}
          </ul>
          {hasNextPage && (
            <div ref={loadMoreRef} className="flex justify-center py-3">
              <Button
                variant="secondary"
                onClick={() => fetchNextPage()}
                disabled={isFetchingNextPage}
              >
                {isFetchingNextPage && <Spinner />}
                Carregar mais
              </Button>
            </div>
          )}
        </div>
      )}
    </Card>
  )
}
