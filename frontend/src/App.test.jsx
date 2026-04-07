import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import App from './App'

describe('App', () => {
  it('renders the toggle button at the top of the page', () => {
    render(<App />)
    const toggle = screen.getByRole('switch')
    expect(toggle).toBeInTheDocument()
  })

  it('renders the toggle in off state by default', () => {
    render(<App />)
    const toggle = screen.getByRole('switch')
    expect(toggle).toHaveAttribute('aria-checked', 'false')
  })

  it('toggles on when clicked', async () => {
    const user = userEvent.setup()
    render(<App />)
    const toggle = screen.getByRole('switch')

    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-checked', 'true')
  })

  it('toggles back off when clicked twice', async () => {
    const user = userEvent.setup()
    render(<App />)
    const toggle = screen.getByRole('switch')

    await user.click(toggle)
    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-checked', 'false')
  })

  it('renders the toggle before other content', () => {
    render(<App />)
    const toggle = screen.getByRole('switch')
    const counter = screen.getByText(/count is/i)
    const position = toggle.compareDocumentPosition(counter)
    expect(position & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  it('still renders the existing counter button', () => {
    render(<App />)
    expect(screen.getByText(/count is/i)).toBeInTheDocument()
  })
})
