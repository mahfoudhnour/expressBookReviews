const express = require('express');
const jwt = require('jsonwebtoken');
let books = require("./booksdb.js");
const regd_users = express.Router();

let users = [];

const isValid = (username)=>{ //returns boolean
//write code to check is the username is valid
}

const authenticatedUser = (username,password)=>{ //returns boolean
//write code to check if username and password match the one we have in records.
}

//only registered users can login
regd_users.post("/login", (req,res) => {
  //Write your code here
  const { username, password } = req.body;
  if (!users.some(u => u.username === username && u.password === password)) return res.status(401).json({message: "Invalid username or password"});
  const accessToken = jwt.sign({ username }, "access", { expiresIn: 3600 });
  req.session.authorization = { accessToken, username };
  return res.status(200).json({message: "Customer successfully logged in"});
});

// Add a book review
regd_users.put("/auth/review/:isbn", (req, res) => {
  //Write your code here
  const book = books[req.params.isbn];
  if (!book) return res.status(404).json({message: "Book not found"});
  book.reviews[req.session.authorization.username] = req.query.review;
  return res.status(200).json({message: "Review added/updated successfully", reviews: book.reviews});
});

regd_users.delete("/auth/review/:isbn", (req, res) => {
  const book = books[req.params.isbn];
  if (!book) return res.status(404).json({message: "Book not found"});
  delete book.reviews[req.session.authorization.username];
  return res.status(200).json({message: "Review deleted successfully", reviews: book.reviews});
});

module.exports.authenticated = regd_users;
module.exports.isValid = isValid;
module.exports.users = users;
