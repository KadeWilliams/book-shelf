import { useState, useEffect } from 'react';
import Book from './Book'

const Books = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooks = async () => {
      const apiUrl = "api/books";

      try {
        const res = await fetch(apiUrl);
        console.log('getting books');
        const data = await res.json();
        setBooks(data);
      } catch (e) {
        console.error("Error getting books", e);
      } finally {
        setLoading(false);
      }
    };


    fetchBooks();
  }, []);

  return (
    <>
      {books.map(book => <Book book={book} />)}
    </>
  )
}

export default Books
