import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'

describe('App Component', () => {
  it('renders the app root element', () => {
    render(<App />)
    expect(document.querySelector('#app-root')).toBeInTheDocument()
  })

  it('renders the hero heading with CI/CD Pipeline text', () => {
    render(<App />)
    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading).toBeInTheDocument()
    expect(heading.textContent).toContain('CI/CD Pipeline')
  })

  it('renders the features section with Key Features title', () => {
    render(<App />)
    expect(screen.getByText('Key Features')).toBeInTheDocument()
  })

  it('renders all six feature cards', () => {
    render(<App />)
    expect(document.querySelectorAll('.feature-card').length).toBe(6)
  })

  it('renders the pipeline status section', () => {
    render(<App />)
    expect(screen.getByText('Pipeline Status')).toBeInTheDocument()
  })

  it('renders the footer with experiment info', () => {
    render(<App />)
    const footer = document.querySelector('.footer')
    expect(footer).toBeInTheDocument()
    expect(footer.textContent).toContain('Experiment 10')
  })
})
