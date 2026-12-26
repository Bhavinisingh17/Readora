
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function BookDetails() {
  const { id } = useParams();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/books/${id}`
        );

        if (!response.ok) {
          throw new Error("Book not found");
        }

        const data = await response.json();
        setBook(data.book);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]);

  if (loading) return <p>Loading book details...</p>;

  if (error) return <p>{error}</p>;

  if (!book) return <p>Book not found.</p>;

  return (
    <main className="book-details-page">

      <Link to="/" className="back-link">
        ← Back to Books
      </Link>

      <section className="book-details-container">

        <div className="details-image">
          <img
            src={`http://localhost:5000${book.coverImage}`}
            alt={book.title}
          />
        </div>

        <div className="details-info">

          <span className="book-type">FOR RENT</span>

          <h1>{book.title}</h1>

          <p className="details-author">
            By {book.author}
          </p>

          <p className="details-genre">
            {book.genre}
          </p>

          <div className="details-price">
            <h2>₹{book.rent}</h2>
            <span>/ {book.duration} days</span>
          </div>

          <p className="details-description">
            {book.description || "No description available."}
          </p>

          <div className="book-extra-details">

            <div>
              <strong>Author</strong>
              <span>{book.author}</span>
            </div>

            <div>
              <strong>Category</strong>
              <span>{book.genre}</span>
            </div>

            <div>
              <strong>Rental Duration</strong>
              <span>{book.duration} days</span>
            </div>

            <div>
              <strong>Rental Price</strong>
              <span>₹{book.rent}</span>
            </div>

          </div>

          <button className="rent-now-btn">
            Rent Now
          </button>

        </div>

      </section>

    </main>
  );
}

export default BookDetails;
