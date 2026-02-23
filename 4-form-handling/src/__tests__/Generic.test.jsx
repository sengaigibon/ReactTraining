import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import { ContactForm } from '../App'

 // Ensure this path matches the actual file

describe("ContactForm component", () => {
  test("renders the form with inputs and a submit button", () => {
    render(<ContactForm />);

    expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent("Contact Customer Support*");
    expect(screen.getByPlaceholderText("Your Name")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Your Message")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Submit" })).toBeInTheDocument();
  });

  test("does not submit empty messages", () => {
    render(<ContactForm />);
    
    const submitButton = screen.getByRole("button", { name: "Submit" });
    fireEvent.click(submitButton);

    expect(screen.queryByRole("table")).not.toBeInTheDocument();
  });

  test("submits a message and displays it in the table", () => {
    render(<ContactForm />);
    
    const nameInput = screen.getByPlaceholderText("Your Name");
    const messageInput = screen.getByPlaceholderText("Your Message");
    const submitButton = screen.getByRole("button", { name: "Submit" });

    fireEvent.change(nameInput, { target: { value: "John Doe" } });
    fireEvent.change(messageInput, { target: { value: "How do I reset my password?" } });
    fireEvent.click(submitButton);

    expect(screen.getByText("John Doe")).toBeInTheDocument();
    expect(screen.getByText("How do I reset my password?")).toBeInTheDocument();
    expect(nameInput.value).toBe("");
    expect(messageInput.value).toBe("");
  });

  test("allows multiple messages to be submitted", () => {
    render(<ContactForm />);
    
    const nameInput = screen.getByPlaceholderText("Your Name");
    const messageInput = screen.getByPlaceholderText("Your Message");
    const submitButton = screen.getByRole("button", { name: "Submit" });

    fireEvent.change(nameInput, { target: { value: "Nick" } });
    fireEvent.change(messageInput, { target: { value: "My order hasn't arrived." } });
    fireEvent.click(submitButton);

    fireEvent.change(nameInput, { target: { value: "Sean" } });
    fireEvent.change(messageInput, { target: { value: "The app crashes on login." } });
    fireEvent.click(submitButton);

    expect(screen.getByText("Nick")).toBeInTheDocument();
    expect(screen.getByText("My order hasn't arrived.")).toBeInTheDocument();
    expect(screen.getByText("Sean")).toBeInTheDocument();
    expect(screen.getByText("The app crashes on login.")).toBeInTheDocument();
  });
});
