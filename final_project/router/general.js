const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();


public_users.post("/register", (req,res) => {
  //Write your code here
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({message: "Username and password required"});
  if (users.some(u => u.username === username)) return res.status(409).json({message: "User already exists"});
  users.push({ username, password });
  return res.status(200).json({message: "User successfully registered. Now you can login"});
});

// Retourne le livre correspondant à l'ISBN
public_users.get('/isbn/:isbn', function (req, res) {
  const book = books[req.params.isbn];
  if (book) {
    return res.status(200).json(book);
  }
  return res.status(404).json({ message: "Book not found" });
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn',function (req, res) {
  //Write your code here
  const book = books[req.params.isbn];
  return book ? res.status(200).json(book) : res.status(404).json({message: "Book not found"});
 });
  
// Get book details based on author
public_users.get('/author/:author',function (req, res) {
  //Write your code here
  return res.status(200).json(Object.values(books).filter(b => b.author === req.params.author));
});

// Get all books based on title
public_users.get('/title/:title',function (req, res) {
  //Write your code here
  return res.status(200).json(Object.values(books).filter(b => b.title === req.params.title));
});

//  Get book review
public_users.get('/review/:isbn',function (req, res) {
  //Write your code here
  const book = books[req.params.isbn];
  return book ? res.status(200).json(book.reviews) : res.status(404).json({message: "Book not found"});
});


const axios = require('axios');
const BASE_URL = 'http://localhost:5000';

// Récupère des données avec Axios et async/await
const fetchData = async (path) => {
  try {
    const response = await axios.get(`${BASE_URL}${path}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching books:", error.message);
    throw error;
  }
};

// Tous les livres
const getAllBooks = () => fetchData('/');
// Livre par ISBN
const getBookByISBN = (isbn) => fetchData(`/isbn/${encodeURIComponent(isbn)}`);
// Livres par auteur
const getBooksByAuthor = (author) => fetchData(`/author/${encodeURIComponent(author)}`);
// Livres par titre
const getBooksByTitle = (title) => fetchData(`/title/${encodeURIComponent(title)}`);

module.exports.general = public_users;
Object.assign(module.exports, { getAllBooks, getBookByISBN, getBooksByAuthor, getBooksByTitle });
