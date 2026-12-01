import { useEffect, useRef, useState } from 'react'
import { Navigate, useParams } from 'react-router'
import { LogoIcon } from '../components/logo'
import { Card } from '../components/ui/card'
import { ApiError, getLinkByShortCode, incrementLinkAccess } from '../lib/api'

export function RedirectPage() {
  const { shortCode = '' } = useParams()
  const [originalUrl, setOriginalUrl] = useState<string | null>(null)
  const [notFound, setNotFound] = useState(false)
  const [error, setError] = useState('')
  const started = useRef(false)

  useEffect(() => {
    if (started.current) return
    started.current = true

    async function redirect() {
      try {
        const link = await getLinkByShortCode(shortCode)
        setOriginalUrl(link.originalUrl)
        await incrementLinkAccess(link.id).catch(() => undefined)
        window.location.replace(link.originalUrl)
      } catch (cause) {
        if (cause instanceof ApiError && cause.status === 404) {
          setNotFound(true)
          return
        }
        setError(
          cause instanceof Error ? cause.message : 'Erro ao buscar o link.'
        )
      }
    }

    redirect()
  }, [shortCode])

  if (notFound) {
    return <Navigate to="/url/not-found" replace />
  }

  return (
    <main className="flex min-h-dvh items-center justify-center px-3">
      <Card
        size="feedback"
        className="flex w-full max-w-[580px] flex-col items-center gap-6 text-center"
      >
        <LogoIcon className="size-12 text-blue-base" />
        {error ? (
          <>
            <h1 className="text-xl">Não foi possível redirecionar</h1>
            <p className="text-md text-gray-500">{error}</p>
          </>
        ) : (
          <>
            <h1 className="text-xl">Redirecionando...</h1>
            <p className="flex flex-col gap-1 text-md text-gray-500">
              <span>
                O link será aberto automaticamente em alguns instantes.
              </span>
              <span>
                Não foi redirecionado?{' '}
                {originalUrl ? (
                  <a className="text-blue-base underline" href={originalUrl}>
                    Acesse aqui
                  </a>
                ) : (
                  <span className="text-gray-400">Acesse aqui</span>
                )}
              </span>
            </p>
          </>
        )}
      </Card>
    </main>
  )
}
