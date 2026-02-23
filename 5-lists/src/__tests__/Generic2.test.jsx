import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import { BookList, books } from '../App2'

 
describe("BookList component", () => {
  test("renders book list with heading", () => {
    render(<BookList />);
    
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Famous React Books");
  });

  test("renders all books correctly", () => {
    render(<BookList />);
    const bookHeadings = screen.getAllByRole("heading", { level: 3 });

    books.forEach((book, index) => {
      expect(bookHeadings[index]).toHaveTextContent(new RegExp(book.title, "i"));
  
      expect(screen.getByText(new RegExp(`Author:\\s*${book.author}`, "i"))).toBeInTheDocument();
      const yearElements = screen.getAllByText(new RegExp(`\\b${book.year}\\b`, "i"));
      expect(yearElements.length).toBeGreaterThan(0);  

    });
  
  });
});
