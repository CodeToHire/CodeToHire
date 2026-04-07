import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import ToggleButton from './ToggleButton'

describe('ToggleButton', () => {
  it('renders with the provided label', () => {
    render(<ToggleButton isOn={false} onToggle={() => {}} label="Dark Mode" />)
    expect(screen.getByText('Dark Mode')).toBeInTheDocument()
  })

  it('renders with default label when none provided', () => {
    render(<ToggleButton isOn={false} onToggle={() => {}} />)
    expect(screen.getByText('Toggle')).toBeInTheDocument()
  })

  it('has role="switch" with correct aria-checked when off', () => {
    render(<ToggleButton isOn={false} onToggle={() => {}} />)
    const toggle = screen.getByRole('switch')
    expect(toggle).toHaveAttribute('aria-checked', 'false')
  })

  it('has correct aria-checked when on', () => {
    render(<ToggleButton isOn={true} onToggle={() => {}} />)
    const toggle = screen.getByRole('switch')
    expect(toggle).toHaveAttribute('aria-checked', 'true')
  })

  it('applies toggle-off class when off', () => {
    render(<ToggleButton isOn={false} onToggle={() => {}} />)
    const toggle = screen.getByRole('switch')
    expect(toggle).toHaveClass('toggle-off')
    expect(toggle).not.toHaveClass('toggle-on')
  })

  it('applies toggle-on class when on', () => {
    render(<ToggleButton isOn={true} onToggle={() => {}} />)
    const toggle = screen.getByRole('switch')
    expect(toggle).toHaveClass('toggle-on')
    expect(toggle).not.toHaveClass('toggle-off')
  })

  it('calls onToggle when clicked', async () => {
    const user = userEvent.setup()
    const handleToggle = vi.fn()
    render(<ToggleButton isOn={false} onToggle={handleToggle} />)

    await user.click(screen.getByRole('switch'))
    expect(handleToggle).toHaveBeenCalledTimes(1)
  })

  it('calls onToggle on each click', async () => {
    const user = userEvent.setup()
    const handleToggle = vi.fn()
    render(<ToggleButton isOn={false} onToggle={handleToggle} />)

    const toggle = screen.getByRole('switch')
    await user.click(toggle)
    await user.click(toggle)
    expect(handleToggle).toHaveBeenCalledTimes(2)
  })

  it('is labelled by the visible label text', () => {
    render(<ToggleButton isOn={false} onToggle={() => {}} label="Notifications" />)
    const toggle = screen.getByRole('switch', { name: 'Notifications' })
    expect(toggle).toBeInTheDocument()
  })
})
