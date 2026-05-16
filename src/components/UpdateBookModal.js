import { Modal, Input, message } from "antd";
import { useEffect, useState } from "react";

import { apiRequest } from "../services/api";
import { validateBook } from "../utils/validations";

const UpdateBookModal = ({
  open,
  onClose,
  selectedBook,
  loadBooks
}) => {

  const [loading, setLoading] = useState(false);

  const [book, setBook] = useState({
    title: "",
    author: "",
    isbn: "",
    publicationYear: ""
  });

  useEffect(() => {

    if (selectedBook) {

      setBook({
        title: selectedBook.title || "",
        author: selectedBook.author || "",
        isbn: selectedBook.isbn || "",
        publicationYear:
          selectedBook.publicationYear || ""
      });

    }

  }, [selectedBook]);

  const handleChange = (e) => {

    setBook({
      ...book,
      [e.target.name]: e.target.value
    });
  };

  const updateBook = () => {

    const validationError = validateBook(book);

    if (validationError) {
      message.error(validationError);
      return;
    }

    setLoading(true);

    apiRequest(
      `/api/books/${book.isbn}`,
      "PUT",
      {
        ...book,
        publicationYear: Number(book.publicationYear)
      }
    )

      .then(() => {

        message.success(
          "Book Updated Successfully"
        );

        loadBooks();

        onClose();
      })

      .catch((error) => {

        message.error(
          error.message || "Update Failed"
        );
      })

      .finally(() => {

        setLoading(false);
      });
  };

  return (
    <Modal
      open={open}
      title="Update Book"
      onOk={updateBook}
      confirmLoading={loading}
      onCancel={onClose}
      destroyOnClose
    >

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
        value={book.isbn}
        disabled
        style={{ marginBottom: "10px" }}
      />

      <Input
        placeholder="Publication Year"
        name="publicationYear"
        value={book.publicationYear}
        onChange={handleChange}
      />

    </Modal>
  );
};

export default UpdateBookModal;