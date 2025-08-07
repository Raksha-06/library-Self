import React from "react";
import "../assets/styles/userdb.css";
import BookList from "../components/bookList";
import { useParams } from "react-router-dom";
//aaaaaaaaaaaaaaaaaaaaaaaaaaaa aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
const books = [
  {
    title: "1984",
    author: "George Orwell",
    publication: "Secker & Warburg",
    yrPublish: 1949,
    genre: "Dystopian, Political Fiction",
    description:
      "1984 is a dystopian social science fiction novel and cautionary tale, written by George Orwell. It critiques the dangers of totalitarianism and excessive surveillance.",
    stock: 25,
    isbn: "9780451524935",
    rentalStatus: "no",
    rentalAmountPerDay: 2.5,
    imageUrl: "https://covers.openlibrary.org/b/id/8225281-L.jpg",
    cost: 120,
  },
  {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    publication: "Charles Scribner's Sons",
    yrPublish: 1925,
    genre: "Novel, Classic Fiction",
    description:
      "The Great Gatsby is a classic American novel that explores themes of wealth, class, and the American Dream in the 1920s. It is considered one of the greatest works of American literature.",
    stock: 18,
    isbn: "9780743273565",
    rentalStatus: "yes",
    rentalAmountPerDay: 3,
    imageUrl: "https://covers.openlibrary.org/b/id/8195599-L.jpg",
    cost: 130,
  },
  {
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    publication: "Little, Brown and Company",
    yrPublish: 1951,
    genre: "Novel, Bildungsroman",
    description:
      "The Catcher in the Rye follows Holden Caulfield, a disillusioned teenager struggling with his place in society and loss of innocence. It is known for its themes of alienation and rebellion.",
    stock: 22,
    isbn: "9780316769488",
    rentalStatus: "yes",
    rentalAmountPerDay: 2.25,
    imageUrl: "https://covers.openlibrary.org/b/id/7552289-L.jpg",
    cost: 110,
  },
  {
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    publication: "J. B. Lippincott & Co.",
    yrPublish: 1960,
    genre: "Novel, Thriller, Fiction",
    description:
      "To Kill a Mockingbird tells the story of a young girl named Scout Finch in the Depression-era South, dealing with racism, prejudice, and the moral lessons she learns from her father, Atticus Finch.",
    stock: 30,
    isbn: "9780061120084",
    rentalStatus: "yes",
    rentalAmountPerDay: 2.5,
    imageUrl: "https://covers.openlibrary.org/b/id/8225261-L.jpg",
    cost: 100,
  },
  {
    title: "Brave New World",
    author: "Aldous Huxley",
    publication: "Chatto & Windus",
    yrPublish: 1932,
    genre: "Science Fiction, Dystopian",
    description:
      "Brave New World explores a futuristic world where a totalitarian state uses technology and genetic engineering to maintain control over its citizens, raising questions about freedom, individuality, and happiness.",
    stock: 17,
    isbn: "9780060850529",
    rentalStatus: "no",
    rentalAmountPerDay: 2.75,
    imageUrl: "https://covers.openlibrary.org/b/id/8225282-L.jpg",
    cost: 140,
  },
  {
    title: "Moby-Dick",
    author: "Herman Melville",
    publication: "Richard Bentley",
    yrPublish: 1851,
    genre: "Adventure, Classic Fiction",
    description:
      "Moby-Dick tells the story of Captain Ahab's obsessive quest to kill Moby Dick, the white whale. It explores themes of obsession, revenge, and the conflict between man and nature.",
    stock: 12,
    isbn: "9781503280787",
    rentalStatus: "no",
    rentalAmountPerDay: 3,
    imageUrl: "https://covers.openlibrary.org/b/id/8363576-L.jpg",
    cost: 150,
  },
  {
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    publication: "George Allen & Unwin",
    yrPublish: 1937,
    genre: "Fantasy, Adventure",
    description:
      "The Hobbit is a fantasy novel that follows Bilbo Baggins, a hobbit who embarks on a dangerous adventure with a group of dwarves to reclaim their homeland from a dragon.",
    stock: 20,
    isbn: "9780618968633",
    rentalStatus: "yes",
    rentalAmountPerDay: 2,
    imageUrl: "https://covers.openlibrary.org/b/id/8207469-L.jpg",
    cost: 110,
  },
  {
    title: "Harry Potter and the Sorcerer's Stone",
    author: "J.K. Rowling",
    publication: "Scholastic",
    yrPublish: 1997,
    genre: "Fantasy, Adventure",
    description:
      "Harry Potter and the Sorcerer's Stone follows the story of a young boy who discovers he is a wizard and embarks on a magical adventure at Hogwarts School of Witchcraft and Wizardry.",
    stock: 35,
    isbn: "9780590353427",
    rentalStatus: "yes",
    rentalAmountPerDay: 2.5,
    imageUrl: "https://covers.openlibrary.org/b/id/7660514-L.jpg",
    cost: 120,
  },
  {
    title: "The Lord of the Rings: The Fellowship of the Ring",
    author: "J.R.R. Tolkien",
    publication: "Allen & Unwin",
    yrPublish: 1954,
    genre: "Fantasy, Adventure",
    description:
      "The Fellowship of the Ring is the first book in The Lord of the Rings trilogy. It follows Frodo Baggins as he sets out on a perilous journey to destroy a powerful ring and save Middle-earth.",
    stock: 15,
    isbn: "9780618574940",
    rentalStatus: "yes",
    rentalAmountPerDay: 3,
    imageUrl: "https://covers.openlibrary.org/b/id/8225462-L.jpg",
    cost: 150,
  },
  {
    title: "The Alchemist",
    author: "Paulo Coelho",
    publication: "HarperCollins",
    yrPublish: 1988,
    genre: "Fiction, Adventure, Philosophy",
    description:
      "The Alchemist is a philosophical novel about a young shepherd named Santiago who embarks on a journey to find a hidden treasure, discovering more about himself and his life's purpose along the way.",
    stock: 40,
    isbn: "9780062315007",
    rentalStatus: "yes",
    rentalAmountPerDay: 2.5,
    imageUrl: "https://covers.openlibrary.org/b/id/8237739-L.jpg",
    cost: 140,
  },
];

const ViewAllBooks = () => {
  const { listName } = useParams();
  return (
    <div>
      <h1 className="header-text">{listName}</h1>
      <BookList books={books} sectionClassName="container-dir-col-view-all" />
    </div>
  );
};

export default ViewAllBooks;
