import css from "./ErrorMessage.module.css";

export default function ErrorMessage() {
  return (
    <div className={css.container}>
      <p className={css.message}>
        No images found for your search. Please try a different term.
      </p>
    </div>
  );
}