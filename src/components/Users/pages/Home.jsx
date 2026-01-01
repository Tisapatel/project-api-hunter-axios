import React, { useEffect, useState } from "react";
import { FaChevronLeft, FaChevronRight, FaBookmark, FaStar, FaFilter } from "react-icons/fa";
import p1 from "../../../assets/images/p1.jpg";
import p2 from "../../../assets/images/p2.jpg";
import p3 from "../../../assets/images/p3.jpg";
import "./Home.css";

const Home = ({ list, borrow, handleBorrowedBook }) => {
  const [newBooks, setNewBooks] = useState([]);
  const [allBooks, setAllBooks] = useState([]);

  useEffect(() => {
    if (!list || list.length === 0) return;
    setNewBooks(list.slice(0, 6));
    setAllBooks(list);
  }, [list]);

  const getQty = (id) => {
    const b = borrow.find(item => item.id === id);
    return b ? b.qty : 0;
  };

  const scrollRow = (direction, rowId) => {
    const row = document.getElementById(rowId);
    if (!row) return;
    row.scrollBy({
      left: direction === "left" ? -280 : 280,
      behavior: "smooth"
    });
  };

  return (
    <div className="netflix-home ">

      {/* ================= HERO ================= */}
      <div className="hero-section">
        <div className="carousel slide">
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img src={p1} className="hero-image" />
              <div className="hero-overlay">
                <h1>Welcome to Digital Library</h1>
                <p>Borrow, read & explore books</p>
                <button className="hero-btn"><FaBookmark /> Browse</button>
              </div>
            </div>
            <div className="carousel-item">
              <img src={p2} className="hero-image" />
              <div className="hero-overlay">
                <h1>Expand Your Mind</h1>
                <button className="hero-btn"><FaStar /> Featured</button>
              </div>
            </div>
            <div className="carousel-item">
              <img src={p3} className="hero-image" />
              <div className="hero-overlay">
                <h1>Reading Starts Here</h1>
                <button className="hero-btn"><FaFilter /> Explore</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= NEW BOOKS ================= */}
      <div className="content-section">
        <div className="row-header">
          <h2>New On My Books</h2>

         
        </div>

        <div className="book-row" id="new-books-row">
          {newBooks.map(book => {
            const qty = getQty(book.id);
            const out = book.quantity <= 0;

            return (
              <div className="book-card-netflix" key={book.id}>
                <img src={book.image} className="book-thumbnail" />

                <div className="book-overlay">
                  <h6>{book.title}</h6>
                  <p>{book.author}</p>

                  <button
                    disabled={out}
                    className="borrow-btn"
                    onClick={() => handleBorrowedBook(book, "add")}
                  >
                    {out ? "Unavailable" : qty ? "Add More" : "Borrow Now"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* ================= ALL BOOKS ================= */}
        <h2 className="mt-5">All Books</h2>

        <div className="books-grid">
          {allBooks.map(book => {
            const qty = getQty(book.id);
            const out = book.quantity <= 0;

            return (
              <div className="book-card-grid" key={book.id}>
                <img src={book.image} className="book-thumbnail" />

                <div className="book-overlay">
                  <h6>{book.title}</h6>
                  <p>{book.author}</p>

                  <button
                    disabled={out}
                    className="borrow-btn"
                    onClick={() => handleBorrowedBook(book, "add")}
                  >
                    {out ? "Unavailable" : qty ? "Add More" : "Borrow Now"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};

export default Home;
