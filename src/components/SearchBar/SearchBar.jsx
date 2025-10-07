import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import toast, { Toaster } from "react-hot-toast";
import css from "./SearchBar.module.css";

export default function SearchBar({ onSubmit }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (input.trim() === "") {
      toast.error("Please enter a search term");
      return;
    }
    
    onSubmit(input.trim());
    setInput("");
  };

  return (
    <header className={css.header}>
      <form className={css.form} onSubmit={handleSubmit}>
        <input
          name="word"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          autoComplete="off"
          placeholder="Search images and photos"
          className={css.input}
        />
        <button className={css.btn} type="submit">
          <FaSearch className={css.searchIcon} />
          <span className={css.searchSpanText}>Search</span>
        </button>
      </form>
      <Toaster position="top-center" />
    </header>
  );
}