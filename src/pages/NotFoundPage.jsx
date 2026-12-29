import { Link } from 'react-router'

function NotFoundPage() {
  return (
    <p className="status">
      Page not found. <Link to="/">Back to all recipes</Link>
    </p>
  )
}

export default NotFoundPage