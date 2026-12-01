import { Link } from 'react-router'
import { useAuth } from '../../auth/AuthContext.tsx'
import corralOscuroHtml from './corral-oscuro.html?raw'
import './CorralOscuroPage.css'

/**
 * A protected React route hosts the Stitch prototype in an isolated iframe.
 * The parent application owns the authenticated session and the route guard.
 * The prototype cannot access the token or call authenticated APIs.
 */
export default function CorralOscuroPage() {
  const { user } = useAuth()

  return (
    <div className="corral-oscuro-page">
      <div className="corral-oscuro-session-bar">
        <Link className="corral-oscuro-back" to="/user">← Volver a Corral Abierto</Link>
        <span className="corral-oscuro-session-label">
          <span aria-hidden="true" className="corral-oscuro-status-dot" />
          Sesión iniciada: <strong>{user?.username}</strong>
        </span>
      </div>
      <iframe
        title="Corral Oscuro — Easter egg"
        className="corral-oscuro-frame"
        srcDoc={corralOscuroHtml}
        sandbox="allow-scripts allow-forms allow-top-navigation-by-user-activation"
        referrerPolicy="no-referrer"
      />
    </div>
  )
}
