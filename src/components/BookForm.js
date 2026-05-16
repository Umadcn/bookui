import { useState } from "react";
import { Card, Input, Button, message } from "antd";

import { apiRequest } from "../services/api";
import { validateBook } from "../utils/validations";

const BookForm = ({ loadBooks }) => {

  const [loading, setLoading] = useState(false);

  const [book, setBook] = useState({
    title: "",
    author: "",
    isbn: "",
    publicationYear: ""
  });

  const handleChange = (e) => {

    setBook({
      ...book,
      [e.target.name]: e.target.value
    });
  };

  const addBook = () => {

    const validationError = validateBook(book);

    if (validationError) {
      message.error(validationError);
      return;
    }

    setLoading(true);

    apiRequest(
      "/api/books",
      "POST",
      {
        ...book,
        publicationYear: Number(book.publicationYear)
      }
    )

      .then(() => {

        message.success("Book Added Successfully");

        setBook({
          title: "",
          author: "",
          isbn: "",
          publicationYear: ""
        });

        loadBooks();
      })

      .catch((error) => {

        if (error.message.includes("Duplicate")) {
          message.error("ISBN already exists");
        }

        else {
          message.error(error.message);
        }
      })

      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <Card title="Add Book">

      <Input
        placeholder="Title"
        name="title"
        value={book.title}
        onChange={handleChange}
        style={{ marginBottom: "10px" }}
      />

      <Input
        placeholder="Author"
        name="author"
        value={book.author}
        onChange={handleChange}
        style={{ marginBottom: "10px" }}
      />

      <Input
        placeholder="ISBN"
        name="isbn"
        value={book.isbn}
        onChange={handleChange}
        style={{ marginBottom: "10px" }}
      />

      <Input
        placeholder="Publication Year"
        name="publicationYear"
        value={book.publicationYear}
        onChange={handleChange}
        style={{ marginBottom: "10px" }}
      />

      <Button
        type="primary"
        block
        loading={loading}
        onClick={addBook}
      >
        Add Book
      </Button>

    </Card>
  );
};

export default BookForm;

