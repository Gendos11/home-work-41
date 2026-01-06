import { Suspense, useMemo } from 'react'
import ErrorBoundary from './components/ErrorBoundary'
import MessageComponent from './components/MessageComponent'
import './App.css'

const createMessagePromise = () =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve('Hello! This message came from a Promise via use().')
    }, 1200)
  })

function App() {
  const messagePromise = useMemo(() => createMessagePromise(), [])

  return (
    <div className="app">
      <h1>MessageComponent + use()</h1>
      <ErrorBoundary fallback={<p className="error">Failed to load.</p>}>
        <Suspense fallback={<p className="loading">Loading...</p>}>
          <MessageComponent messagePromise={messagePromise} />
        </Suspense>
      </ErrorBoundary>
    </div>
  )
}

export default App
