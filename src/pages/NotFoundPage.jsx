import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="empty-state not-found">
      <p className="not-found-code">404</p>
      <h3>This page does not exist</h3>
      <p>The link you followed is broken or the page has moved.</p>
      <Link to="/" className="btn btn-primary">
        Go to the board
      </Link>
    </div>
  )
}
