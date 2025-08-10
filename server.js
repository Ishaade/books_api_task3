const express = require("express");
const app = express();
const port = 3000;

// Middleware to parse JSON request bodies
app.use(express.json());

// Step 4: In-memory array for books
let books = [
    { id: 1, title: "The Hobbit", author: "J.R.R. Tolkien" },
    { id: 2, title: "1984", author: "George Orwell" }
];

// Step 5: GET /books - return all books
app.get("/books", (req, res) => {
    res.json(books);
});

// Step 6: POST /books - add new book
app.post("/books", (req, res) => {
    const { title, author } = req.body;
    const newBook = {
        id: books.length ? books[books.length - 1].id + 1 : 1,
        title,
        author
    };
    books.push(newBook);
    res.status(201).json(newBook);
});

// Step 7: PUT /books/:id - update book
app.put("/books/:id", (req, res) => {
    const bookId = parseInt(req.params.id);
    const { title, author } = req.body;
    const book = books.find(b => b.id === bookId);

    if (!book) {
        return res.status(404).json({ message: "Book not found" });
    }

    book.title = title || book.title;
    book.author = author || book.author;

    res.json(book);
});

// Step 8: DELETE /books/:id - remove book
app.delete("/books/:id", (req, res) => {
    const bookId = parseInt(req.params.id);
    const bookIndex = books.findIndex(b => b.id === bookId);

    if (bookIndex === -1) {
        return res.status(404).json({ message: "Book not found" });
    }

    const deletedBook = books.splice(bookIndex, 1);
    res.json(deletedBook[0]);
});

// Step 3: Start server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
