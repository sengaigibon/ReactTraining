// React 16.x code​​​​​​‌‌‌‌​​‌​​‌‌​​‌​‌​​‌​‌‌​​​ below
import React from "react";
import { createGlobalStyle } from "styled-components";


export function BookList() {
  return (
      <div>
          <h2>Famous React Books</h2>
          {books.length > 0 && books.map( (book) => (
            <BookDetails key={book.id} book={book} />
          ))}
      </div>
  );
}

function BookDetails({ book }) {
  return (
      <div>
          <h3>{book.title}</h3>
          <p>Author: {book.author}</p>
          <p>Published: {book.year}</p>
      </div>
  );
}

export const books = [
  { id: 1, title: "Learning React", author: "Alex Banks & Eve Porcello", year: 2020 },
  { id: 2, title: "Fullstack React", author: "Anthony Accomazzo, Nathaniel Murray, Ari Lerner, and others", year: 2017 },
  { id: 3, title: "React Up and Running", author: "Stoyan Stefanov", year: 2016 },
  { id: 4, title: "The Road to React", author: "Robin Wieruch", year: 2022 },
  { id: 5, title: "React and React Native", author: "Adam Boduch", year: 2020 }
];

// App component that renders the list of books
function App() {
  return (
      <div className="App">
          <GlobalStyle />
          <BookList />
      </div>
  );
}

/* Ignore and do not change the code below */
/**
 * Preview function
 * This function renders the `App` component and is used for visual rendering
 * during the challenge. Candidates do not need to modify this.
 */
export function Preview() {
  return <App />;
}

const GlobalStyle = createGlobalStyle`
  body {
    font-family: Arial, sans-serif;
  }
`;

/* Ignore and do not change the code above */

// Export the main App component
export default App;
