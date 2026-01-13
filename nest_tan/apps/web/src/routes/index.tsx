import { createFileRoute,Link } from '@tanstack/react-router'
import logo from '../logo.svg'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  return (
    <div className="text-center container items-center flex">
     <Link to="/tasks"> tasks</Link>
    </div>
  )
}
