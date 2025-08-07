import Fuse from "fuse.js";

/**
 * Perform fuzzy search on the list of books using Fuse.js.
 * @param {Array} books - Array of books to search through.
 * @param {string} searchTerm - The search term input by the user.
 * @returns {Array} - Array of filtered books based on the search term.
 */
export const performSearch = (books, searchTerm) => {
  if (!searchTerm.trim()) {
    return books; // If no search term, return all books
  }

  const fuse = new Fuse(books, {
    keys: ["name", "author", "genre"], // Fields to search on
    includeScore: true,
    threshold: 0.3, // Adjust to make the search more or less strict
  });

  const results = fuse.search(searchTerm);
  return results.map((result) => result.item); // Return filtered books
};
