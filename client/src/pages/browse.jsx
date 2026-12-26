
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getBooks } from "../services/bookService";

function BrowseBooks() {
  const [books, setBooks] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const categories = [
    "All", "Fiction", "Romance", "Mystery",
    "Self-Help", "Fantasy", "Biography",
  ];

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const data = await getBooks();
        setBooks(Array.isArray(data) ? data : data.books || []);
      } catch (error) {
        console.error("Error fetching books:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  const filteredBooks = books.filter((book) => {
    const matchesCategory =
      selectedCategory === "All" || book.genre === selectedCategory;

    const matchesSearch =
      book.title?.toLowerCase().includes(search.toLowerCase()) ||
      book.author?.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="!min-h-screen !bg-[#FAF7F0] !px-6 !py-10">
      <div className="!max-w-7xl !mx-auto">

        <div className="!mb-8">
          <p className="!text-sm !text-[#9A6848] !font-semibold !tracking-widest !uppercase">
            Explore Readora
          </p>

          <h1 className="!text-3xl !font-serif !font-bold !text-[#2F241D] !mt-2">
            Find Your Next Favourite Book
          </h1>

          <p className="!text-[#7A6B60] !mt-2">
            Browse our collection and rent the stories you love.
          </p>
        </div>

        <input
          type="text"
          placeholder="Search by book title or author..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="!w-full md:!w-96 !px-4 !py-3 !rounded-xl !border !border-[#E7D7B4] !bg-white !outline-none focus:!border-[#9A6848]"
        />

        <div className="!flex !flex-wrap !gap-3 !my-7">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`!px-5 !py-2 !rounded-full !text-sm !transition ${
                selectedCategory === category
                  ? "!bg-[#2F241D] !text-white"
                  : "!bg-white !text-[#2F241D] !border !border-[#E7D7B4] hover:!bg-[#E7D7B4]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="!flex !justify-between !items-center !mb-5">
          <h2 className="!text-xl !font-semibold !text-[#2F241D]">
            Available Books
          </h2>

          <span className="!text-sm !text-[#7A6B60]">
            {filteredBooks.length} books found
          </span>
        </div>

        {loading ? (
          <p className="!text-center !py-16 !text-[#7A6B60]">
            Loading books...
          </p>
        ) : filteredBooks.length > 0 ? (
          <div className="!grid !grid-cols-2 md:!grid-cols-3 lg:!grid-cols-4 !gap-6">
            {filteredBooks.map((book) => (
              <Link
                to={`/books/${book._id}`}
                key={book._id}
                className="!block !bg-white !rounded-xl !overflow-hidden !shadow-sm hover:!shadow-md !transition"
              >
                <div className="!relative !h-64 !bg-[#E7D7B4]">
                  <img
                    src={`http://localhost:5000${book.coverImage}`}
                    alt={book.title}
                    className="!w-full !h-full !object-cover"
                  />

                  <span className="!absolute !top-3 !left-3 !bg-[#2F241D] !text-white !text-xs !px-3 !py-1 !rounded-full">
                    For Rent
                  </span>
                </div>

                <div className="!p-4">
                  <h3 className="!font-semibold !text-[#2F241D] !truncate">
                    {book.title}
                  </h3>

                  <p className="!text-sm !text-[#7A6B60] !mt-1">
                    {book.author}
                  </p>

                  <div className="!flex !justify-between !items-center !mt-4">
                    <div>
                      <strong className="!text-[#9A6848]">
                        ₹{book.rent}
                      </strong>
                      <small className="!text-[#7A6B60]">
                        {" "}/ {book.duration} days
                      </small>
                    </div>

                    <span className="!text-sm !font-semibold !text-[#9A6848]">
                      View Details →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="!text-center !py-16 !text-[#7A6B60]">
            No books found. Try another search.
          </p>
        )}
      </div>
    </div>
  );
}

export default BrowseBooks;
