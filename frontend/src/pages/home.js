// import React from "react";
// import logo from "../assets/images/logo.png";
// import img1 from "../assets/images/homeImg.png";
// import img2 from "../assets/images/digital_payment.png";
// import img3 from "../assets/images/genres.png";
// import { Link } from "react-router-dom";
// import "../assets/styles/App.css";

// const Home = () => {
//   return (
//     <div>
//       <ul className="homeNav">
//         <li id="logo">
//           <a href="/">
//             <img src={logo} alt="logo" />
//           </a>
//         </li>
//         <li>
//           <a href="#home">Home</a>
//         </li>
//         <li>
//           <a href="#rentBook">Rent a Book</a>
//         </li>
//         <li>
//           <a href="#categories">Categories</a>
//         </li>
//         <li>
//           <a href="#aboutUs">About Us</a>
//         </li>
//         <li>
//           <a href="#contactUs">Contact Us</a>
//         </li>
//         <li>
//           <Link id="login" to="/signIn">
//             Log In / Sign Up
//           </Link>
//         </li>
//       </ul>

//   <div className="body">
//     <section id="home" className="cards">
//       <div>
//         <br />
//         <h1>Your Library Anytime Anywhere</h1>
//         <h1>
//           Digitally Rent, Order, Enjoy <br /> Books Made Easy with Library
//           Self
//         </h1>
//         <p>Read Anytime As You Wish... Enjoy...</p>
//       </div>
//       <img className="imgeOnpg" src={img1} alt="image in home page" />
//     </section>
//     <section id="rentBook" className="cards">
//       <div>
//         <h1>Rent Books</h1>
//         <p>
//           Select the number of days you need and pay a total amount based on
//           your rental period, giving you flexible access to digital books!
//         </p>
//         <img className="img2" src={img2} alt="image2 in home page" />
//         <p>
//           "Download Your Book Now and Enjoy Reading Offline!"
//           <br />
//           Order Your Books Through Us and Enjoy Seamless Shopping!
//         </p>
//       </div>
//     </section>
//     <section id="categories" className="cards">
//       <div>
//         <h1>Categories</h1>
//         <p>
//           Browse Our Extensive Book Collection—Simply Find Your Favorite
//           Genre and Let Your Reading Adventure Begin! There's a world of
//           stories waiting for you!
//           <br />
//           <img className="img2" src={img3} alt="image3 in home page" />
//           Explore a variety of genres including fiction, mystery, romance,
//           fantasy, and non-fiction—something for every reader to enjoy!
//         </p>
//       </div>
//     </section>
//     <section id="aboutUs">
//       <div>
//         <h1>About Library Self</h1>
//         <p>
//           Library Self is the destination for discovering, buying, renting,
//           and enjoying books! Whether you're a passionate reader or someone
//           looking for your next great read, we’ve got you covered. At
//           Library Book Store, we believe in making reading more accessible
//           and enjoyable. We offer a wide range of books from various genres,
//           available both as physical copies and digital e-books. Our
//           easy-to-use platform allows you to browse, purchase, and instantly
//           download books to your device for offline reading. With a focus on
//           customer satisfaction, we ensure a seamless experience where you
//           can explore your favorite genres, make secure purchases, and
//           access your books anytime, anywhere. Whether you prefer the feel
//           of a printed page or the convenience of digital reading, we have
//           something for everyone. Join our community of book lovers today,
//           and start your reading journey with us!
//         </p>
//       </div>
//     </section>
//     <section id="contactUs">
//       <h1>Contact Us</h1>
//       <p>Email Us: libraryselfservice@gmail.com</p>
//       <p>Address: Hosur, Tamil Nadu, India</p>
//     </section>
//   </div>
// </div>
//   );
// };

// export default Home;
import React from "react";
import img1 from "../assets/images/homeImg.png";
import img2 from "../assets/images/digital_payment.png";
import img3 from "../assets/images/genres.png";
import "../assets/styles/App.css";

import Layout from "../components/layout";

const Home = () => {
  return (
    <Layout>
      <div className="body">
        <section id="home" className="cards">
          <div>
            <br />
            <h1>Your Library Anytime Anywhere</h1>
            <h1>
              Digitally Rent, Order, Enjoy <br /> Books Made Easy with Library
              Self
            </h1>
            <p>Read Anytime As You Wish... Enjoy...</p>
          </div>
          <img className="imgeOnpg" src={img1} alt="image in home page" />
        </section>
        <section id="rentBook" className="cards">
          <div>
            <h1>Rent Books</h1>
            <p>
              Select the number of days you need and pay a total amount based on
              your rental period, giving you flexible access to digital books!
            </p>
            <img className="img2" src={img2} alt="image2 in home page" />
            <p>
              "Download Your Book Now and Enjoy Reading Offline!"
              <br />
              Order Your Books Through Us and Enjoy Seamless Shopping!
            </p>
          </div>
        </section>
        <section id="categories" className="cards">
          <div>
            <h1>Categories</h1>
            <p>
              Browse Our Extensive Book Collection—Simply Find Your Favorite
              Genre and Let Your Reading Adventure Begin! There's a world of
              stories waiting for you!
              <br />
              <img className="img2" src={img3} alt="image3 in home page" />
              Explore a variety of genres including fiction, mystery, romance,
              fantasy, and non-fiction—something for every reader to enjoy!
            </p>
          </div>
        </section>
        <section id="aboutUs">
          <div>
            <h1>About Library Self</h1>
            <p>
              Library Self is the destination for discovering, buying, renting,
              and enjoying books! Whether you're a passionate reader or someone
              looking for your next great read, we’ve got you covered. At
              Library Book Store, we believe in making reading more accessible
              and enjoyable. We offer a wide range of books from various genres,
              available both as physical copies and digital e-books. Our
              easy-to-use platform allows you to browse, purchase, and instantly
              download books to your device for offline reading. With a focus on
              customer satisfaction, we ensure a seamless experience where you
              can explore your favorite genres, make secure purchases, and
              access your books anytime, anywhere. Whether you prefer the feel
              of a printed page or the convenience of digital reading, we have
              something for everyone. Join our community of book lovers today,
              and start your reading journey with us!
            </p>
          </div>
        </section>
        <section id="contactUs">
          <h1>Contact Us</h1>
          <p>Email Us: libraryselfservice@gmail.com</p>
          <p>Address: Hosur, Tamil Nadu, India</p>
        </section>
      </div>
    </Layout>
  );
};
// const Home = () => {
//   return (
//     <div className="container">
//       <header className="header">
//         <nav className="nav-wrapper">
//           <a href="/">
//             <img src={logo} alt="logo" />
//           </a>
//           <ul className="homeNav">
//             {/* <li id="logo">
//               <a href="/">
//                 <img src={logo} alt="logo" />
//               </a>
//             </li> */}
//             <li>
//               <a href="#home">Home</a>
//             </li>
//             <li>
//               <a href="#rentBook">Rent a Book</a>
//             </li>
//             <li>
//               <a href="#categories">Categories</a>
//             </li>
//             <li>
//               <a href="#aboutUs">About Us</a>
//             </li>
//             <li>
//               <a href="#contactUs">Contact Us</a>
//             </li>
//             <li>
//               <Link id="login" to="/signIn">
//                 Log In / Sign Up
//               </Link>
//             </li>
//           </ul>
//         </nav>
//       </header>

//       <div>
//         <section id="home" className="cards">
//           <div>
//             <br />
//             <h1>Your Library Anytime Anywhere</h1>
//             <h1>
//               Digitally Rent, Order, Enjoy <br /> Books Made Easy with Library
//               Self
//             </h1>
//             <p>Read Anytime As You Wish... Enjoy...</p>
//           </div>
//           <img className="imgeOnpg" src={img1} alt="image in home page" />
//         </section>
//         <section id="rentBook" className="cards">
//           <div>
//             <h1>Rent Books</h1>
//             <p>
//               Select the number of days you need and pay a total amount based on
//               your rental period, giving you flexible access to digital books!
//             </p>
//             <img className="img2" src={img2} alt="image2 in home page" />
//             <p>
//               "Download Your Book Now and Enjoy Reading Offline!"
//               <br />
//               Order Your Books Through Us and Enjoy Seamless Shopping!
//             </p>
//           </div>
//         </section>
//         <section id="categories" className="cards">
//           <div>
//             <h1>Categories</h1>
//             <p>
//               Browse Our Extensive Book Collection—Simply Find Your Favorite
//               Genre and Let Your Reading Adventure Begin! There's a world of
//               stories waiting for you!
//               <br />
//               <img className="img2" src={img3} alt="image3 in home page" />
//               Explore a variety of genres including fiction, mystery, romance,
//               fantasy, and non-fiction—something for every reader to enjoy!
//             </p>
//           </div>
//         </section>
//         <section id="aboutUs">
//           <div>
//             <h1>About Library Self</h1>
//             <p>
//               Library Self is the destination for discovering, buying, renting,
//               and enjoying books! Whether you're a passionate reader or someone
//               looking for your next great read, we’ve got you covered. At
//               Library Book Store, we believe in making reading more accessible
//               and enjoyable. We offer a wide range of books from various genres,
//               available both as physical copies and digital e-books. Our
//               easy-to-use platform allows you to browse, purchase, and instantly
//               download books to your device for offline reading. With a focus on
//               customer satisfaction, we ensure a seamless experience where you
//               can explore your favorite genres, make secure purchases, and
//               access your books anytime, anywhere. Whether you prefer the feel
//               of a printed page or the convenience of digital reading, we have
//               something for everyone. Join our community of book lovers today,
//               and start your reading journey with us!
//             </p>
//           </div>
//         </section>
//         <section id="contactUs">
//           <h1>Contact Us</h1>
//           <p>Email Us: libraryselfservice@gmail.com</p>
//           <p>Address: Hosur, Tamil Nadu, India</p>
//         </section>
//       </div>
//     </div>
//   );
// };

export default Home;
