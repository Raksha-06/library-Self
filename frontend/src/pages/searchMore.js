import React, { useState, useEffect } from "react";
import MultiSelect from "multiselect-react-dropdown";
import Select from "react-dropdown-select";
import api from "../services/api";
import BookList from "../components/bookList";
import "../assets/styles/searchMore.css";
import BookSearch from "./BookSearch";
const SearchMore = () => {
  const [books, setBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState([]);
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [rating, setRatingOrder] = useState("none");
  const [publishYrOrder, setpublishYrOrder] = useState("none");
  const [rentalStatus, setRentalStatus] = useState("none");
  const [filteredBooks, setFilteredBooks] = useState([]);
  const availableGenres = [
    { name: "Anime", id: 1 },
    { name: "Action", id: 2 },
    { name: "Adventure", id: 3 },
    { name: "Romance", id: 4 },
    { name: "Epic Poetry", id: 5 },
    { name: "Dystopian", id: 6 },
    { name: "Psychological Fiction", id: 7 },
    { name: "Fantasy", id: 8 },
    { name: "Realistic Fiction", id: 9 },
    { name: "Historical Fiction", id: 10 },
    { name: "Novel", id: 11 },
    { name: "Thriller", id: 12 },
    { name: "Fiction", id: 13 },
    { name: "Tragedy", id: 14 },
    { name: "Mystery", id: 15 },
    { name: "All", id: 16 },
  ];
  const order = [
    { value: "none", label: "None" },
    { value: "asc", label: "Ascending" },
    { value: "desc", label: "Descending" },
  ];
  const rentStatus = [
    { value: "none", label: "None" },
    { value: "yes", label: "Yes" },
    { value: "no", label: "No" },
  ];

  useEffect(() => {
    api
      .get("/books")
      .then((response) => {
        if (response.data && response.data.data.books) {
          setBooks(response.data.data.books);
          setFilteredBooks(response.data.data.books);
        } else {
          setBooks([]);
          setFilteredBooks([]);
        }
      })
      .catch((error) => {
        console.error("Error fetching books:", error);
        setBooks([]);
        setFilteredBooks([]);
      });
    // Retrieve cart data from sessionStorage
  }, []);

  const handleSelect = (selectedList) => {
    setSelectedGenres(selectedList);
    applyFilters(selectedList, rentalStatus, rating, publishYrOrder);
  };

  const handleRemove = (selectedList) => {
    setSelectedGenres(selectedList);
    applyFilters(selectedList, rentalStatus, rating, publishYrOrder);
  };

  const handleRatingsSort = (selectedOption) => {
    const selectedOrder = selectedOption[0].value;
    setRatingOrder(selectedOrder);
    applyFilters(selectedGenres, publishYrOrder, rentalStatus, selectedOrder);
  };

  const handleRentalStatusSort = (selectedOption) => {
    const selectedOrder = selectedOption[0].value;
    setRentalStatus(selectedOrder);
    applyFilters(selectedGenres, publishYrOrder, selectedOrder, rating);
  };

  const handlePublishYearSort = (selectedOption) => {
    const selectedOrder = selectedOption[0].value;
    setpublishYrOrder(selectedOrder);
    applyFilters(
      selectedGenres,
      publishYrOrder,
      rentalStatus,
      rating,
      selectedOrder
    );
  };

  const applyFilters = (
    selectedGenres,
    rating,
    rentalStatus,
    publishYearOrder
  ) => {
    let filtered = [...books];
    if (
      selectedGenres &&
      selectedGenres.length > 0 &&
      !selectedGenres.some((genre) => genre.name === "All")
    ) {
      const selectedGenreNames = selectedGenres.map((genre) => genre.name);
      filtered = filtered.filter((book) => {
        const bookGenres = book.genre.split(",").map((genre) => genre.trim());
        return selectedGenreNames.some((selectedGenre) =>
          bookGenres.includes(selectedGenre)
        );
      });
    }

    if (rentalStatus !== "none") {
      filtered = filtered.filter((book) => book.rentalStatus === rentalStatus);
    }
    if (rating !== "none") {
      filtered = filtered.sort((a, b) => {
        const ratingA = a.rating ? parseFloat(a.rating) : 0;
        const ratingB = b.rating ? parseFloat(b.rating) : 0;

        if (rating === "asc") {
          return ratingA - ratingB;
        } else if (rating === "desc") {
          return ratingB - ratingA;
        }
        return 0;
      });
    }

    if (publishYearOrder !== "none") {
      filtered = filtered.sort((a, b) => {
        const yearA = a.yrPublish;
        const yearB = b.yrPublish;
        return publishYearOrder === "asc" ? yearA - yearB : yearB - yearA;
      });
    }

    setFilteredBooks(filtered);
  };

  return (
    <section>
      <input
        className="searchbar-dashBoard"
        type="text"
        id="search"
        placeholder="🔍 Search..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <div className="filter-options">
        <p>Genres</p>
        <MultiSelect
          className="react-select"
          options={availableGenres}
          selectedValues={selectedGenres}
          onSelect={handleSelect}
          onRemove={handleRemove}
          displayValue="name"
          closeOnSelect={true}
          filterBy="name"
        />

        <p>Publish Year</p>
        <Select
          className="react-select"
          options={order}
          onChange={handlePublishYearSort}
        />
        <p>Ratings</p>
        <Select
          className="react-select"
          options={order}
          onChange={handleRatingsSort}
        />
        <p>Rental Status</p>
        <Select
          className="react-select"
          options={rentStatus}
          onChange={handleRentalStatusSort}
        />
      </div>
      <BookList
        books={filteredBooks}
        sectionClassName="container-dir-col-view-all"
      />
    </section>
  );
};

export default SearchMore;
