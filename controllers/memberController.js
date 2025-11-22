import { booksPath, membersPath, readJSON, writeJSON } from "../utils/fileUtils.js";

// Add a new member
export const addMember = (req, res) => {
  const members = readJSON(membersPath);
  const { name, email } = req.body;
  const id = members.length > 0 ? Math.max(...members.map(m => m.id)) + 1 : 1;
  const newMember = { id, name, email, membershipDate: new Date(), borrowedBooks: [] };
  members.push(newMember);
  writeJSON(membersPath, members);
  res.status(201).json(newMember);
};

// Get all members
export const getAllMembers = (req, res) => {
  const members = readJSON(membersPath);
  res.json(members);
};

// Get member by ID
export const getMemberById = (req, res) => {
  const members = readJSON(membersPath);
  const id = parseInt(req.params.id);
  const member = members.find(m => m.id === id);
  if (!member) return res.status(404).json({ error: "Member not found" });
  res.json(member);
};

// Update member
export const updateMember = (req, res) => {
  const members = readJSON(membersPath);
  const id = parseInt(req.params.id);
  const index = members.findIndex(m => m.id === id);
  if (index === -1) return res.status(404).json({ error: "Member not found" });
  members[index] = { ...members[index], ...req.body };
  writeJSON(membersPath, members);
  res.json(members[index]);
};

// Delete member
export const deleteMember = (req, res) => {
  let members = readJSON(membersPath);
  const id = parseInt(req.params.id);
  members = members.filter(m => m.id !== id);
  writeJSON(membersPath, members);
  res.json({ message: `Member with id ${id} deleted` });
};

// Borrow a book
export const borrowBook = async (req, res) => {
  try {
    const members = readJSON(membersPath);
    const books = readJSON(booksPath);
    const memberId = parseInt(req.params.memberId);
    const bookId = parseInt(req.params.bookId);

    const member = members.find(m => m.id === memberId);
    if (!member) return res.status(404).json({ error: "Member not found" });

    const book = books.find(b => b.id === bookId);
    if (!book) return res.status(404).json({ error: "Book not found" });

    if (book.copies <= 0) return res.status(400).json({ error: "No copies available" });
    if (member.borrowedBooks.find(b => b.bookId === bookId))
      return res.status(400).json({ error: "Member already borrowed this book" });

    await new Promise(resolve => setTimeout(resolve, 500));

    const borrowDate = new Date();
    member.borrowedBooks.push({ bookId, borrowDate });
    book.copies -= 1;
    book.available = book.copies > 0;

    writeJSON(membersPath, members);
    writeJSON(booksPath, books);

    res.json({ message: `${member.name} borrowed ${book.title}` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Return a book
export const returnBook = async (req, res) => {
  try {
    const members = readJSON(membersPath);
    const books = readJSON(booksPath);
    const memberId = parseInt(req.params.memberId);
    const bookId = parseInt(req.params.bookId);

    const member = members.find(m => m.id === memberId);
    if (!member) return res.status(404).json({ error: "Member not found" });

    const book = books.find(b => b.id === bookId);
    if (!book) return res.status(404).json({ error: "Book not found" });

    const borrowedIndex = member.borrowedBooks.findIndex(b => b.bookId === bookId);
    if (borrowedIndex === -1)
      return res.status(400).json({ error: "This book was not borrowed by the member" });

    await new Promise(resolve => setTimeout(resolve, 500));

    member.borrowedBooks.splice(borrowedIndex, 1);
    book.copies += 1;
    book.available = true;

    writeJSON(membersPath, members);
    writeJSON(booksPath, books);

    res.json({ message: `${member.name} returned ${book.title}` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get overdue books
export const getOverdueBooks = (req, res) => {
  const members = readJSON(membersPath);
  const books = readJSON(booksPath);

  const overdue = [];
  const now = new Date();

  members.forEach(member => {
    member.borrowedBooks.forEach(borrow => {
      const diff = (now - new Date(borrow.borrowDate)) / (1000 * 60 * 60 * 24); // in days
      if (diff > 7) {
        const book = books.find(b => b.id === borrow.bookId);
        overdue.push({
          member: member.name,
          book: book ? book.title : "Unknown",
          borrowedDays: Math.floor(diff)
        });
      }
    });
  });

  res.json(overdue);
};
