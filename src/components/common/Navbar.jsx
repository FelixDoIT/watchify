import { useState, useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { Navbar, Nav, Container, Button } from 'react-bootstrap'
import { NAV_LINKS } from '../../constants'
import useTheme from '../../hooks/useTheme'

const AppNavbar = () => {
  const location = useLocation()
  const [expanded, setExpanded] = useState(false)
  const { dark, toggle } = useTheme()

  useEffect(() => { setExpanded(false) }, [location])

  const ThemeBtn = ({ className = '' }) => (
    <Button
      variant="outline-secondary"
      size="sm"
      onClick={toggle}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`rounded-circle p-0 d-flex align-items-center justify-content-center ${className}`}
      style={{ width: 32, height: 32 }}
    >
      {dark ? '☀️' : '🌙'}
    </Button>
  )

  return (
    <Navbar expand="md" sticky="top" className="navbar-glass border-bottom" expanded={expanded} onToggle={setExpanded}>
      <Container fluid="xl">
        <Navbar.Brand as={Link} to="/" className="fw-bold fs-4 brand-glow">Watchify</Navbar.Brand>

        {/* Mobile: theme + hamburger */}
        <div className="d-flex align-items-center gap-2 d-md-none">
          <ThemeBtn />
          <Navbar.Toggle aria-controls="main-nav" />
        </div>

        <Navbar.Collapse id="main-nav">
          <Nav className="ms-md-auto mb-2 mb-md-0 gap-md-1">
            {NAV_LINKS.map(link => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setExpanded(false)}
                className={({ isActive }) =>
                  `nav-link fw-semibold ${isActive ? 'text-info' : 'text-body-secondary'}`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </Nav>
          <ThemeBtn className="d-none d-md-flex ms-2" />
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default AppNavbar
