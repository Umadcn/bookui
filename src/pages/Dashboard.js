import { useEffect, useState } from "react";

import {
  Row,
  Col,
  Input,
  Button,
  message,
  Empty
} from "antd";

import Navbar from "../components/Navbar";
import BookForm from "../components/BookForm";
import BookList from "../components/BookList";

import { apiRequest } from "../services/api";

const Dashboard = () => {

  const [books, setBooks] = useState([]);

  const [isbn, setIsbn] = useState("");

  const [loading, setLoading] =
    useState(false);

  const loadBooks = () => {

    setLoading(true);

    apiRequest("/api/books")

      .then((data) => {

        setBooks(
          Array.isArray(data) ? data : []
        );
      })

      .catch((error) => {

        message.error(error.message);
      })

      .finally(() => {

        setLoading(false);
      });
  };

  const searchBook = () => {

    if (!isbn.trim()) {

      message.error("Please enter ISBN");

      return;
    }

    setLoading(true);

    apiRequest(`/api/books/${isbn}`)

      .then((data) => {

        setBooks(data ? [data] : []);
      })

      .catch(() => {

        message.error("Book Not Found");

        setBooks([]);
      })

      .finally(() => {

        setLoading(false);
      });
  };

  useEffect(() => {

    loadBooks();

  }, []);

  return (
    <>

      <Navbar />

      <div style={{ padding: "20px" }}>

        <div
          style={{
            marginBottom: "20px"
          }}
        >

          <Input
            placeholder="Enter ISBN"
            value={isbn}
            onChange={(e) =>
              setIsbn(e.target.value)
            }
            style={{
              width: "300px",
              marginRight: "10px"
            }}
          />

          <Button
            type="primary"
            onClick={searchBook}
            loading={loading}
          >
            Search Book
          </Button>

          <Button
            style={{
              marginLeft: "10px"
            }}
            onClick={() => {

              setIsbn("");

              loadBooks();
            }}
          >
            Show All
          </Button>

        </div>

        <Row gutter={20}>

          <Col span={8}>
            <BookForm
              loadBooks={loadBooks}
            />
          </Col>

          <Col span={16}>

            {
              books.length === 0
              ?

              <Empty
                description="No Books Found"
              />

              :

              <BookList
                books={books}
                loadBooks={loadBooks}
              />
            }

          </Col>

        </Row>

      </div>

    </>
  );
};

export default Dashboard;