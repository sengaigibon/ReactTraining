import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import { BirdCounter } from '../App'

describe("BirdCounter component", () => {
  test("increments the count when the button is clicked", () => {
    render(<BirdCounter />);
    
    const button = screen.getByRole("button", { name: "Add a Bird" });

    fireEvent.click(button);
    expect(screen.getByText("Birds spotted: 1")).toBeInTheDocument();

    fireEvent.click(button);
    expect(screen.getByText("Birds spotted: 2")).toBeInTheDocument();
  });

  test("updates the count correctly after multiple clicks", () => {
    render(<BirdCounter />);
    
    const button = screen.getByRole("button", { name: "Add a Bird" });

    // Click 5 times
    for (let i = 0; i < 5; i++) {
      fireEvent.click(button);
    }

    expect(screen.getByText("Birds spotted: 5")).toBeInTheDocument();
  });
});
