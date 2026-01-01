import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const useBook = () => {
  const [book, setBook] = useState({});
  const [list, setList] = useState([]);
  const [borrow, setBorrow] = useState([]);
  const navigate = useNavigate();

  const BASE_URL = "http://localhost:3000"; // <-- Your JSON-server port

  // 🔹 Fetch Books & Borrow from Server
  useEffect(() => {
    const fetchData = async () => {
      try {
        const bookRes = await axios.get(`${BASE_URL}/books`);
        const borrowRes = await axios.get(`${BASE_URL}/borrow`);
        setList(bookRes.data);
        setBorrow(borrowRes.data);
      } catch (error) {
        console.log("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  // 🔹 Add OR Update Book
  const handleSubmit = async (bookData) => {
    if (bookData.id) {
      // UPDATE existing (PUT)
      await axios.put(`${BASE_URL}/books/${bookData.id}`, bookData);
    } else {
      // ADD new (POST)
      await axios.post(`${BASE_URL}/books`, { ...bookData, id: Date.now() });
    }

    // Refresh list
    const res = await axios.get(`${BASE_URL}/books`);
    setList(res.data);
    setBook({});
    navigate("/admin/view-book");
  };

  // 🔹 Delete Book
  const handleDelete = async (id) => {
    await axios.delete(`${BASE_URL}/books/${id}`);
    await axios.delete(`${BASE_URL}/borrow/${id}`).catch(() => {});
    
    const res = await axios.get(`${BASE_URL}/books`);
    const res2 = await axios.get(`${BASE_URL}/borrow`);
    setList(res.data);
    setBorrow(res2.data);
  };

  // 🔹 Edit Book
  const handleEdit = async (id) => {
    const res = await axios.get(`${BASE_URL}/books/${id}`);
    setBook(res.data);
    navigate("/admin/add-book");
  };

  // 🔹 Borrow System (Add / Remove / Delete)
  const handleBorrowedBook = async (bookItem, action) => {
    if (!bookItem) return alert("Book not available!");

    // get book
    const { data } = await axios.get(`${BASE_URL}/books/${bookItem.id}`);
    const stockBook = data;

    // get borrow list for user
    const borrowed = borrow.find((b) => b.id === stockBook.id);
    const totalBorrowed = borrow.reduce((sum, b) => sum + (b.qty || 0), 0);

    // ---------------- ADD ----------------
    if (action === "add") {
      if (totalBorrowed >= 5) return alert("Maximum 5 books allowed!");
      if (stockBook.quantity <= 0) return alert("Out of stock!");

      await axios.put(`${BASE_URL}/books/${stockBook.id}`, {
        ...stockBook,
        quantity: stockBook.quantity - 1,
      });

      if (borrowed) {
        await axios.put(`${BASE_URL}/borrow/${borrowed.id}`, {
          ...borrowed,
          qty: borrowed.qty + 1,
        });
      } else {
        await axios.post(`${BASE_URL}/borrow`, {
          ...stockBook,
          qty: 1,
        });
      }
    }

    // ---------------- REMOVE QUANTITY ----------------
    if (action === "removeQty" && borrowed) {
      await axios.put(`${BASE_URL}/books/${stockBook.id}`, {
        ...stockBook,
        quantity: stockBook.quantity + 1,
      });

      if (borrowed.qty > 1) {
        await axios.put(`${BASE_URL}/borrow/${borrowed.id}`, {
          ...borrowed,
          qty: borrowed.qty - 1,
        });
      } else {
        await axios.delete(`${BASE_URL}/borrow/${borrowed.id}`);
      }
    }

    // ---------------- DELETE BORROW ----------------
    if (action === "delete" && borrowed) {
      await axios.put(`${BASE_URL}/books/${stockBook.id}`, {
        ...stockBook,
        quantity: stockBook.quantity + borrowed.qty,
      });
      await axios.delete(`${BASE_URL}/borrow/${borrowed.id}`);
    }

    // Refresh updated data
    setList((await axios.get(`${BASE_URL}/books`)).data);
    setBorrow((await axios.get(`${BASE_URL}/borrow`)).data);
  };

  return {
    book,
    setBook,
    list,
    borrow,
    handleSubmit,
    handleDelete,
    handleEdit,
    handleBorrowedBook,
  };
};

export default useBook;
