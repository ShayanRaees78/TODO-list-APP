import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar p-3 d-flex justify-content-between">
      <h2>TODO APP</h2>

      <ul className="d-flex list-unstyled m-0">
        <li className="mx-3">
          <Link className="text-white text-decoration-none" to="/home">Home</Link>
        </li>
        <li className="mx-3">
          <Link className="about-link text-white text-decoration-none" to="/about">About</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;