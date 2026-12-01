import { Link } from 'react-router'
import { Card } from '../components/ui/card'

export function NotFoundPage() {
  return (
    <main className="flex min-h-dvh items-center justify-center px-3">
      <Card
        size="feedback"
        className="flex w-full max-w-[580px] flex-col items-center gap-6 text-center"
      >
        <p
          className="text-[64px] font-extrabold leading-none tracking-[0.08em] text-blue-base md:text-[85px]"
          aria-hidden="true"
        >
          404
        </p>
        <h1 className="text-xl">Link não encontrado</h1>
        <p className="text-md text-gray-500">
          O link que você está tentando acessar não existe, foi removido ou é
          uma URL inválida. Saiba mais em{' '}
          <Link className="text-blue-base underline" to="/">
            lnk.it
          </Link>
          .
        </p>
      </Card>
    </main>
  )
}
