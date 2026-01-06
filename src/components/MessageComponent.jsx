import { use } from 'react'

function MessageComponent({ messagePromise }) {
  const message = use(messagePromise)

  return <p>{message}</p>
}

export default MessageComponent
