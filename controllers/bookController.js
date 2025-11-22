import { booksPath, readJSON, writeJSON } from "../utils/fileUtils.js";

// Get all books
export const getAllBooks = (req, res) => {
  const books = readJSON(booksPath);
  res.json(books);
};

// Add a new book
export const addBook = (req, res) => {
  const books = readJSON(booksPath);
  const { title, author, publishedYear, genre, copies } = req.body;
  const id = books.length > 0 ? Math.max(...books.map(b => b.id)) + 1 : 1;
  const newBook = { id, title, author, publishedYear, genre, copies, available: copies > 0 };
  books.push(newBook);
  writeJSON(booksPath, books);
  res.status(201).json(newBook);
};

// Get book by ID
export const getBookById = (req, res) => {
  const books = readJSON(booksPath);
  const id = parseInt(req.params.id);
  const book = books.find(b => b.id === id);
  if (!book) return res.status(404).json({ error: "Book not found" });
  res.json(book);
};

// Update book
export const updateBook = (req, res) => {
  const books = readJSON(booksPath);
  const id = parseInt(req.params.id);
  const index = books.findIndex(b => b.id === id);
  if (index === -1) return res.status(404).json({ error: "Book not found" });
  books[index] = { ...books[index], ...req.body };
  books[index].available = books[index].copies > 0;
  writeJSON(booksPath, books);
  res.json(books[index]);
};

// Delete book
export const deleteBook = (req, res) => {
  let books = readJSON(booksPath);
  const id = parseInt(req.params.id);
  books = books.filter(b => b.id !== id);
  writeJSON(booksPath, books);
  res.json({ message: `Book with id ${id} deleted` });
};

// Search books
export const searchBooks = (req, res) => {
  const books = readJSON(booksPath);
  const { title, author } = req.query;
  let results = books;

  if (title) {
    results = results.filter(b => b.title.toLowerCase().includes(title.toLowerCase()));
  }

  if (author) {
    results = results.filter(b => b.author.toLowerCase().includes(author.toLowerCase()));
  }

  res.json(results);
};
