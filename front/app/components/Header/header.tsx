import charlie_logo from "@/assets/Charlie.png";
import { useState } from "react";
import { Link } from "react-router";
import "./header.css";
import Modals from "./modal.js";
export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <header>
      <nav>
        <Link to="/">
          <img src={charlie_logo} alt="Logo" />
        </Link>
        <ul>
          <li>
            <Link to="/profil"> profil</Link>
          </li>
          <li>
            <button onClick={() => setIsOpen(true)}>
              connexion/inscription
            </button>
            {isOpen && <Modals onClose={() => setIsOpen(false)} />}
          </li>
        </ul>
      </nav>
    </header>
  );
}
