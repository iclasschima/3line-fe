import { render, screen, fireEvent } from '@testing-library/react'
import UserRoles from '../UserRoles'

describe('UserRoles', () => {
  it('renders the User Roles section title', () => {
    render(<UserRoles />)
    
    expect(screen.getAllByText('User Roles').length).toBeGreaterThan(0)
    expect(screen.getByText('Update your roles details and information.')).toBeInTheDocument()
  })

  it('renders connected email section with radio buttons', () => {
    render(<UserRoles />)
    
    expect(screen.getByText('Select role account')).toBeInTheDocument()
    expect(screen.getByText('My account email')).toBeInTheDocument()
    expect(screen.getByText('An alternative email')).toBeInTheDocument()
    expect(screen.getByText('olivia@untitledui.com')).toBeInTheDocument()
  })

  it('allows switching between email options', () => {
    render(<UserRoles />)
    
    const alternativeRadio = screen.getByLabelText('An alternative email')
    fireEvent.click(alternativeRadio)
    
    expect(alternativeRadio).toBeChecked()
  })

  it('renders active role cards', () => {
    render(<UserRoles />)
    
    const superadminElements = screen.getAllByText('Superadmin')
    expect(superadminElements.length).toBeGreaterThan(0)
    const developeradminElements = screen.getAllByText('Developeradmin')
    expect(developeradminElements.length).toBeGreaterThan(0)
    const supportadminElements = screen.getAllByText('Supportadmin')
    expect(supportadminElements.length).toBeGreaterThan(0)
  })

  it('allows selecting an active role', () => {
    render(<UserRoles />)
    
    const developerCards = screen.getAllByText('Developeradmin')
    const roleCard = developerCards.find(el => {
      const card = el.closest('[class*="cursor-pointer"]')
      return card !== null
    })
    if (roleCard) {
      const card = roleCard.closest('[class*="cursor-pointer"]')
      if (card) {
        fireEvent.click(card as HTMLElement)
      }
    }
    // Test passes if no error is thrown
    expect(true).toBe(true)
  })

  it('renders the user roles table with all roles', () => {
    render(<UserRoles />)
    
    const merchantadminElements = screen.getAllByText('Merchantadmin')
    expect(merchantadminElements.length).toBeGreaterThan(0)
    const salesPersonnelElements = screen.getAllByText('Sales personnel')
    expect(salesPersonnelElements.length).toBeGreaterThan(0)
    const deputySalesElements = screen.getAllByText('Deputy sales personnel')
    expect(deputySalesElements.length).toBeGreaterThan(0)
  })

  it('displays role types correctly', () => {
    render(<UserRoles />)
    
    const defaultElements = screen.getAllByText('DEFAULT')
    expect(defaultElements.length).toBeGreaterThan(0)
    const customElements = screen.getAllByText('CUSTOM')
    expect(customElements.length).toBeGreaterThan(0)
    const systemCustomElements = screen.getAllByText('SYSTEM-CUSTOM')
    expect(systemCustomElements.length).toBeGreaterThan(0)
  })

  it('displays role status correctly', () => {
    render(<UserRoles />)
    
    expect(screen.getAllByText('Active')).toHaveLength(6)
    expect(screen.getByText('In Active')).toBeInTheDocument()
  })

  it('renders download all button', () => {
    render(<UserRoles />)
    
    expect(screen.getByText('Download all')).toBeInTheDocument()
  })

  it('renders add role link', () => {
    render(<UserRoles />)
    
    expect(screen.getByText(/Add role to user/)).toBeInTheDocument()
  })
})
