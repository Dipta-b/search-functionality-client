import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [dresses, setDresses] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  useEffect(() => {
    axios
      .get("http://localhost:5000/dresses")
      .then((res) => setDresses(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleSearch = () => {
    axios
      .get(`http://localhost:5000/dresses/search?search=${search}`)
      .then((res) => setDresses(res.data))
      .catch((err) => console.error(err));
  };

  const handleCategory = (e) => {
    const selectedCategory = e.target.value;
    setCategory(selectedCategory);
    if (selectedCategory === "all") {
      // fetch all dresses again
      axios.get("http://localhost:5000/dresses").then((res) => {
        setDresses(res.data);
      });
    } else {
      // fetch only male/female
      axios
        .get(`http://localhost:5000/dresses/category/${selectedCategory}`)
        .then((res) => {
          setDresses(res.data);
        });
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center mb-4">
          <input
            type="text"
            placeholder="Search dresses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input input-bordered w-full max-w-sm"
          />
          <button
            className="btn btn-ghost btn-circle ml-2"
            onClick={handleSearch}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>
        </div>

        <div>
          <select
            value={category}
            onChange={handleCategory}
            className="select select-accent w-full max-w-xs"
          >
            <option disabled>Filter by category</option>
            <option value="all">All</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {dresses.map((dress) => (
          <div key={dress._id} className="card glass w-full shadow-xl">
            <figure>
              <img
                src={dress.image}
                alt={dress.dress_name}
                className="h-48 w-full object-cover"
              />
            </figure>
            <div className="card-body">
              <h2 className="card-title">{dress.dress_name}</h2>
              <p>Category: {dress.category}</p>
              <p>Stock: {dress.stock_availability}</p>
              <p className="font-bold text-lg">${dress.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
