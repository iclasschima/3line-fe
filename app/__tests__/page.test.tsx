import { render, screen, fireEvent } from '@testing-library/react'
import Home from '../page'

// Mock the components
jest.mock('@/components/Sidebar', () => {
  return function MockSidebar({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    return (
      <div data-testid="sidebar" data-open={isOpen}>
        <button onClick={onClose}>Close</button>
      </div>
    )
  }
})

jest.mock('@/components/MobileHeader', () => {
  return function MockMobileHeader({ onMenuClick }: { onMenuClick: () => void }) {
    return <button onClick={onMenuClick}>Menu</button>
  }
})

jest.mock('@/components/UserRoles', () => {
  return function MockUserRoles() {
    return <div>User Roles Component</div>
  }
})

describe('Home Page', () => {
  it('renders the settings page title', () => {
    render(<Home />)
    
    expect(screen.getByText('Settings')).toBeInTheDocument()
    expect(screen.getByText('Manage your team and preferences here.')).toBeInTheDocument()
  })

  it('renders all tab triggers', () => {
    render(<Home />)
    
    expect(screen.getByText('My details')).toBeInTheDocument()
    expect(screen.getByText('Profile')).toBeInTheDocument()
    expect(screen.getByText('Password')).toBeInTheDocument()
    expect(screen.getByText('Team')).toBeInTheDocument()
    expect(screen.getByText('Plan')).toBeInTheDocument()
    expect(screen.getByText('Roles')).toBeInTheDocument()
    expect(screen.getByText('Notifications')).toBeInTheDocument()
    expect(screen.getByText('Integrations')).toBeInTheDocument()
    expect(screen.getByText('API')).toBeInTheDocument()
  })

  it('shows User Roles content by default', () => {
    render(<Home />)
    
    expect(screen.getByText('User Roles Component')).toBeInTheDocument()
  })

  it('opens sidebar when menu button is clicked', () => {
    render(<Home />)
    
    const menuButton = screen.getByText('Menu')
    fireEvent.click(menuButton)
    
    const sidebar = screen.getByTestId('sidebar')
    expect(sidebar).toHaveAttribute('data-open', 'true')
  })

  it('closes sidebar when close button is clicked', () => {
    render(<Home />)
    
    // Open sidebar first
    const menuButton = screen.getByText('Menu')
    fireEvent.click(menuButton)
    
    // Close sidebar
    const closeButton = screen.getByText('Close')
    fireEvent.click(closeButton)
    
    const sidebar = screen.getByTestId('sidebar')
    expect(sidebar).toHaveAttribute('data-open', 'false')
  })
})
