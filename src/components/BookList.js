import { useState } from "react";
import {
  Table,
  Button,
  Space,
  Popconfirm,
  message
} from "antd";

import { apiRequest } from "../services/api";
import UpdateBookModal from "./UpdateBookModal";

const BookList = ({
  books,
  loadBooks
}) => {

  const [selectedBook, setSelectedBook] =
    useState(null);

  const [open, setOpen] = useState(false);

  const [deleteLoading, setDeleteLoading] =
    useState(false);

  const deleteBook = (isbn) => {

    setDeleteLoading(true);

    apiRequest(
      `/api/books/${isbn}`,
      "DELETE"
    )

      .then(() => {

        message.success(
          "Book Deleted Successfully"
        );

        loadBooks();
      })

      .catch((error) => {

        message.error(error.message);
      })

      .finally(() => {

        setDeleteLoading(false);
      });
  };

  const openUpdateModal = (record) => {

    setSelectedBook(record);

    setOpen(true);
  };

  const columns = [
    {
      title: "Title",
      dataIndex: "title"
    },
    {
      title: "Author",
      dataIndex: "author"
    },
    {
      title: "ISBN",
      dataIndex: "isbn"
    },
    {
      title: "Publication Year",
      dataIndex: "publicationYear"
    },
    {
      title: "Actions",
      render: (_, record) => (
        <Space>

          <Button
            type="primary"
            onClick={() =>
              openUpdateModal(record)
            }
          >
            Update
          </Button>

          <Popconfirm
            title="Delete Book"
            description="Are you sure?"
            onConfirm={() =>
              deleteBook(record.isbn)
            }
            okText="Yes"
            cancelText="No"
          >
            <Button
              danger
              loading={deleteLoading}
            >
              Delete
            </Button>
          </Popconfirm>

        </Space>
      )
    }
  ];

  return (
    <>

      <Table
        columns={columns}
        dataSource={books}
        rowKey="isbn"
        pagination={{ pageSize: 5 }}
      />

      <UpdateBookModal
        open={open}
        onClose={() => setOpen(false)}
        selectedBook={selectedBook}
        loadBooks={loadBooks}
      />

    </>
  );
};

export default BookList;