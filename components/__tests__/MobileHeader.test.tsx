import { render, screen, fireEvent } from '@testing-library/react'
import MobileHeader from '../MobileHeader'

describe('MobileHeader', () => {
  it('renders the mobile header with logo', () => {
    const mockOnMenuClick = jest.fn()
    render(<MobileHeader onMenuClick={mockOnMenuClick} />)
    
    expect(screen.getByText('3Line')).toBeInTheDocument()
  })

  it('renders the hamburger menu button', () => {
    const mockOnMenuClick = jest.fn()
    render(<MobileHeader onMenuClick={mockOnMenuClick} />)
    
    const menuButton = screen.getByRole('button')
    expect(menuButton).toBeInTheDocument()
  })

  it('calls onMenuClick when menu button is clicked', () => {
    const mockOnMenuClick = jest.fn()
    render(<MobileHeader onMenuClick={mockOnMenuClick} />)
    
    const menuButton = screen.getByRole('button')
    fireEvent.click(menuButton)
    
    expect(mockOnMenuClick).toHaveBeenCalledTimes(1)
  })
})
