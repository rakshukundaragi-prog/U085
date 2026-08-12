import { useState } from "react";
import "./App.css";

function App() {
  const [page, setPage] = useState("index");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      {/* Navigation */}
      <nav>
        <button onClick={() => setPage("index")}>Index</button>
        <button onClick={() => setPage("about")}>About</button>
        <button onClick={() => setPage("course")}>Course</button>
        <button onClick={() => setPage("contact")}>Contact</button>
      </nav>

      {/* Index Page */}
      {page === "index" && (
        <div className="container">
          <h1>Welcome to My Website</h1>
          <p>This is the Index/Home page.</p>
        </div>
      )}

      {/* About Page */}
      {page === "about" && (
        <div className="container">
          <h1>About</h1>
          <p>This website is created using React.</p>
        </div>
      )}

      {/* Course Page */}
      {page === "course" && (
        <div className="container">
          <h1>Courses</h1>
          <ul>
            <li>React JS</li>
            <li>JavaScript</li>
            <li>HTML & CSS</li>
            <li>Node JS</li>
          </ul>
        </div>
      )}

      {/* Contact Page */}
      {page === "contact" && (
        <div className="container">
          <h1>Contact Us</h1>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <textarea
              placeholder="Enter your message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />

            <button type="submit">Submit</button>
          </form>

          {/* Display entered information */}
          {submitted && (
            <div className="result">
              <h2>Your Information</h2>

              <p>
                <b>Name:</b> {name}
              </p>

              <p>
                <b>Email:</b> {email}
              </p>

              <p>
                <b>Message:</b> {message}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;