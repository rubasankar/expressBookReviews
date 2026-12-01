
const express = require("express");
const axios = require("axios");

let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;

const public_users = express.Router();

const API_BASE_URL = "http://localhost:5000";

// User registration
public_users.post("/register", (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    if (username && password) {
        if (isValid(username)) {
            users.push({
                username: username,
                password: password
            });

            return res.status(200).json({
                message: "User successfully registered.Now you can login"
            });
        } else {
            return res.status(404).json({
                message: "User already exists!"
            });
        }
    }

    return res.status(404).json({
        message: "Unable to register user."
    });
});

public_users.get("/api/books-data", (req, res) => {
    return res.status(200).json(books);
});


// Get all books using Axios and Promise callbacks
public_users.get("/", (req, res) => {
    axios.get(`${API_BASE_URL}/api/books-data`)
        .then((response) => {
            return res.status(200).json(response.data);
        })
        .catch((error) => {
            return res.status(500).json({
                message: "Error retrieving all books",
                error: error.message
            });
        });
});


// Get book details based on ISBN using Axios
public_users.get("/isbn/:isbn", (req, res) => {
    const isbn = req.params.isbn;

    axios.get(`${API_BASE_URL}/api/books-data`)
        .then((response) => {
            const book = response.data[isbn];

            if (book) {
                return res.status(200).json(book);
            }

            return res.status(404).json({
                message: "The provided book does not exist"
            });
        })
        .catch((error) => {
            return res.status(500).json({
                message: "Error retrieving book by ISBN",
                error: error.message
            });
        });
});


// Get book details based on Author using Axios
public_users.get("/author/:author", (req, res) => {
    const author = req.params.author;

    axios.get(`${API_BASE_URL}/api/books-data`)
        .then((response) => {
            const matchingBooks = Object.values(response.data).filter(
                (book) => book.author === author
            );

            if (matchingBooks.length > 0) {
                return res.status(200).json(matchingBooks);
            }

            return res.status(404).json({
                message: "The provided author does not exist"
            });
        })
        .catch((error) => {
            return res.status(500).json({
                message: "Error retrieving books by author",
                error: error.message
            });
        });
});


// Get book details based on Title using Axios
public_users.get("/title/:title", (req, res) => {
    const title = req.params.title;

    axios.get(`${API_BASE_URL}/api/books-data`)
        .then((response) => {
            const matchingBooks = Object.values(response.data).filter(
                (book) => book.title === title
            );

            if (matchingBooks.length > 0) {
                return res.status(200).json(matchingBooks);
            }

            return res.status(404).json({
                message: "The provided book title does not exist"
            });
        })
        .catch((error) => {
            return res.status(500).json({
                message: "Error retrieving books by title",
                error: error.message
            });
        });
});


// Get book reviews based on ISBN
public_users.get("/review/:isbn", (req, res) => {
    const isbn = req.params.isbn;

    if (books[isbn]) {
        return res.status(200).json(books[isbn].reviews);
    }

    return res.status(404).json({
        message: "Provided book does not exist"
    });
});


module.exports.general = public_users;
