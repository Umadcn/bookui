export const validateBook = (book) => {

  if (!book.title.trim()) {
    return "Title is required";
  }

  if (!book.author.trim()) {
    return "Author is required";
  }

  if (!book.isbn.trim()) {
    return "ISBN is required";
  }

  if (!book.publicationYear) {
    return "Publication Year is required";
  }

  if (isNaN(book.publicationYear)) {
    return "Publication Year must be a number";
  }

  if (Number(book.publicationYear) < 1000) {
    return "Publication Year is invalid";
  }

  return null;
};