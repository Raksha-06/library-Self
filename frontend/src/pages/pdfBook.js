// import React from "react";
// import { useParams , useNavigate } from "react-router-dom";
// import Layout from "../components/layout";
// import axios from 'axios';
// // import './BookPdf.css';
// const BookPdf = () => {
//   const { isbn } = useParams();
// const navigate = useNavigate();
//  const [pdfUrl, setPdfUrl] = useState(null);
//   const [error, setError] = useState(null);
//   return (
//     <Layout>
//     <div style={{ padding: "2rem" }}>
//       <h1>Reading Book</h1>
//       <p><strong>ISBN:</strong> {isbn}</p>

//       <p>This is the reading page for the book.</p>
//     </div>
//     </Layout>
//   );
// };

// export default BookPdf;
import React, { useEffect, useState } from 'react';
import {useNavigate,useLocation } from 'react-router-dom';
import axios from 'axios';
import '../assets/styles/bookPDF.css'; // we'll add styles here

const BookPdf = () => {
  const navigate = useNavigate();
const location=useLocation();   
const {isbn}=location.state||{};
  const [pdfUrl, setPdfUrl] = useState(null);
  const [error, setError] = useState(null);
console.log(isbn);
  useEffect(() => {
    const fetchPdf = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/libraryself/user/pdf/${isbn}`,
          { responseType: 'blob', withCredentials: true }
        );
        console.log(response.status);

        const file = new Blob([response.data], { type: 'application/pdf' });
        const fileURL = URL.createObjectURL(file);
        setPdfUrl(fileURL);
      } catch (err) {
        setError('Failed to load PDF');
        console.error(err);
      }
    };

    fetchPdf();
    return () => {
      if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    };
  }, [isbn]);

  const handleClose = () => navigate(-1); // go back

  return (
    <div className="pdf-reader-container">
      <button className="close-btn" onClick={handleClose}>
        &times;
      </button>

      <h2 className="pdf-heading">Reading Book — ISBN: {isbn}</h2>

      {error && <p className="error">{error}</p>}

      {pdfUrl ? (
        <iframe
          src={pdfUrl}
          title="Book PDF"
          className="pdf-frame"
          sandbox="allow-scripts allow-same-origin" // restrict iframe behavior
        ></iframe>
      ) : (
        <p>Loading PDF...</p>
      )}
    </div>
  );
};

export default BookPdf;
