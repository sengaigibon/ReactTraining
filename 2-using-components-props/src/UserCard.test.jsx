 import React from "react";
 import { render, screen } from '@testing-library/react'
import { describe, test, expect } from 'vitest'
import { UserCard } from './App'

describe("UserCard component 1", () => {
  test("renders a user's name and email correctly", () => {
    render(<UserCard name="Maria Malin" email="maria@example.com" />);
    
    expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent("Maria Malin");
    expect(screen.getByText("Email: maria@example.com")).toBeInTheDocument();
  });
});

describe("UserCard component 2", () => {
    test("renders another user's name and email correctly", () => {
        render(<UserCard name="Simon Smith" email="simon@example.com" />);
        
        expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent("Simon Smith");
        expect(screen.getByText("Email: simon@example.com")).toBeInTheDocument();
    });
});

describe("UserCard component 3", () => {
    test("renders multiple user cards", () => {
        render(
        <>
            <UserCard name="Maria Malin" email="maria@example.com" />
            <UserCard name="Simon Smith" email="simon@example.com" />
            <UserCard name="Zhang Liu" email="zhang@example.com" />
        </>
        );

        expect(screen.getByText("Maria Malin")).toBeInTheDocument();
        expect(screen.getByText("Simon Smith")).toBeInTheDocument();
        expect(screen.getByText("Zhang Liu")).toBeInTheDocument();
  });
});