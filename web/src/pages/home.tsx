import { useCallback, useEffect, useState } from 'react'
import { CreateLinkForm } from '../components/create-link-form'
import { LinksList } from '../components/links-list'
import { Logo } from '../components/logo'

type Feedback = { tone: 'error' | 'success'; message: string } | null

export function HomePage() {
  const [feedback, setFeedback] = useState<Feedback>(null)

  useEffect(() => {
    if (!feedback) return
    const timeout = setTimeout(() => setFeedback(null), 4000)
    return () => clearTimeout(timeout)
  }, [feedback])

  const showNotice = useCallback(
    (message: string) => setFeedback({ tone: 'success', message }),
    []
  )
  const showError = useCallback(
    (message: string) => setFeedback({ tone: 'error', message }),
    []
  )

  return (
    <main className="mx-auto flex w-full max-w-[980px] flex-col gap-6 px-3 py-8 md:gap-8 md:px-6 lg:px-0 lg:py-[88px]">
      <header className="flex justify-center lg:justify-start">
        <Logo />
      </header>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:gap-5">
        <CreateLinkForm onCreated={showNotice} />
        <LinksList onNotice={showNotice} onError={showError} />
      </div>

      {feedback && (
        <p
          role={feedback.tone === 'error' ? 'alert' : 'status'}
          data-tone={feedback.tone}
          className="fixed bottom-4 left-1/2 z-10 w-[calc(100%-24px)] max-w-[380px] -translate-x-1/2 rounded-lg bg-blue-base px-4 py-3 text-sm font-semibold text-white shadow-lg data-[tone=error]:bg-danger md:left-auto md:right-6 md:translate-x-0"
        >
          {feedback.message}
        </p>
      )}
    </main>
  )
}
