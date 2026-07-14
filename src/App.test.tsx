import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import App from './App'
import React from 'react'

describe('App Integration', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('renders schedule title and navigates weeks', () => {
    render(<App />)
    
    // Check that we start on Week 1
    const titleElement = screen.getByTestId('week-title')
    expect(titleElement.textContent).toContain('Week 1')

    // Click next week
    const nextBtn = screen.getByText(/Next Week/i)
    fireEvent.click(nextBtn)

    // Check we navigated to Week 2
    expect(titleElement.textContent).toContain('Week 2')

    // Check that it wrote to localStorage
    const saved = localStorage.getItem('chronos_schedule_data')
    expect(saved).not.toBeNull()
    const parsed = JSON.parse(saved!)
    expect(parsed.currentSchedule).toBe(1)
  })
})
