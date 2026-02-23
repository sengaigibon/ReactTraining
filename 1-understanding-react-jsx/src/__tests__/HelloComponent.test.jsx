import React from 'react'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import { HelloComponent } from '../App'

describe('HelloComponent', () => {
  it('should render a heading level 2 with welcome text', () => {
    render(<HelloComponent />)
    
    const heading = screen.getByRole('heading', { level: 2 })
    expect(heading).toBeInTheDocument()
    expect(heading).toHaveTextContent('Hello, welcome to the React challenge!')
  })
})
