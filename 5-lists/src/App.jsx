// React 16.x code​​​​​​‌‌‌‌​​‌​​‌‌​​‌​‌​‌‌‌​​‌​​ below
import React, { useState } from "react";
import { createGlobalStyle } from "styled-components";
import './App.css';

// export function BookList() {
//     const [bookList, setBookList] = useState(books);
//     const [title, setTitle] = useState("");
//     const [author, setAuthor] = useState("");

//     const handleSubmit = (e) => {
//         e.preventDefault();
//         if (title && author) {
//             const newBook = {
//                 id: bookList.length + 1,
//                 title,
//                 author
//             };
//             setBookList([...bookList, newBook]);
//             setTitle("");
//             setAuthor("");
//         }
//     };

//     return (
//         <div>
//             <h2>Famous Programming Books</h2>
            
//             <form onSubmit={handleSubmit}>
//                 <input 
//                     type="text" 
//                     placeholder="Book Title" 
//                     value={title} 
//                     onChange={(e) => setTitle(e.target.value)} 
//                 />
//                 <input 
//                     type="text" 
//                     placeholder="Author" 
//                     value={author} 
//                     onChange={(e) => setAuthor(e.target.value)} 
//                 />
//                 <button onClick={handleSubmit} type="submit">Add Book</button>
//             </form>

//             {bookList.length > 0 ? (
//                 <ul>
//                     {bookList.map((book) => (
//                         <li key={book.id}>{book.title} - {book.author} </li>
//                     ))}
//                 </ul>
//             ) : (<p>No books available at the moment.</p>)}

//         </div>
//     );
// }

export function BookList() {
    const [page, setPage] = useState(1);
    const booksPerPage = 5;
    const totalPages = Math.ceil(books.length / booksPerPage);
    
    const displayedBooks = books.slice((page - 1) * booksPerPage, page * booksPerPage);

    return (
        <div>
            <h2>Paginated Book List</h2>
            <ul>
                {displayedBooks.map((book) => (
                    <li key={book.id}>{book.title}</li>
                ))}
            </ul>

            <button 
                className={page === 1 ? "disabled" : ""}
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
            >Previous</button>
            <button 
                className={page === totalPages ? "disabled" : ""}
                disabled={page === totalPages}
                onClick={() => setPage(page + 1)}
            >Next</button>
        </div>
    );
}

function App() {
    return (
        <div className="App">
            <GlobalStyle />
            <BookList />
        </div>
    );
}

// export const books = []; 
export const books = Array.from({ length: 11 }, (_, i) => ({ id: i + 1, title: `Book ${i + 1}` }));

/* Ignore and do not change the code below */
export function Preview() {
    return <App />;
}
export default App;

const GlobalStyle = createGlobalStyle`
    body {
        font-family: Arial, sans-serif;
    }
    input {
        display: block;
        margin: 10px 0;
        padding: 8px;
        width: 100%;
    }
    button {
        padding: 8px;
        background-color: blue;
        color: white;
        border: none;
        border-radius: 5px;
        cursor: pointer;
    }
    button:hover {
        background-color: darkblue;
    }
    ul {
        margin-top: 10px;
    }
    button.disabled {
        background-color: grey;
    }
`;

/* Ignore and do not change the code above */

