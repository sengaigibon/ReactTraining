import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import { BookList, books } from '../App'

 
describe("BookList component", () => {
  test("renders the initial state with no books", () => {
    render(<BookList />);
    
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Famous Programming Books");
    expect(screen.getByText("No books available at the moment.")).toBeInTheDocument();
  });

  test("allows the user to add a book", () => {
    render(<BookList />);
    
    const titleInput = screen.getByPlaceholderText("Book Title");
    const authorInput = screen.getByPlaceholderText("Author");
    const addButton = screen.getByRole("button", { name: "Add Book" });

    // Simulate entering book details
    fireEvent.change(titleInput, { target: { value: "JavaScript from beginner to professional" } });
    fireEvent.change(authorInput, { target: { value: "Maaike, Laurence, Rob" } });

    // Click add book button
    fireEvent.click(addButton);


    // Check if book is added to the list
    expect(screen.getByText("JavaScript from beginner to professional - Maaike, Laurence, Rob")).toBeInTheDocument();
  });

  test("adds multiple books correctly", () => {
    render(<BookList />);

    const titleInput = screen.getByPlaceholderText("Book Title");
    const authorInput = screen.getByPlaceholderText("Author");
    const addButton = screen.getByRole("button", { name: "Add Book" });

    // Add first book
    fireEvent.change(titleInput, { target: { value: "JavaScript from beginner to professional" } });
    fireEvent.change(authorInput, { target: { value: "Maaike, Laurence, Rob" } });
    fireEvent.click(addButton);

    // Add second book
    fireEvent.change(titleInput, { target: { value: "You Don't Know JS" } });
    fireEvent.change(authorInput, { target: { value: "Kyle Simpson" } });
    fireEvent.click(addButton);

    // Check if both books are in the list
    expect(screen.getByText("JavaScript from beginner to professional - Maaike, Laurence, Rob")).toBeInTheDocument();
    expect(screen.getByText("You Don't Know JS - Kyle Simpson")).toBeInTheDocument();
  });

});
