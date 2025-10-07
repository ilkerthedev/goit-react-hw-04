import css from "./ImageCard.module.css";

export default function ImageCard({ url, alt, openModal }) {
  const handleClick = () => {
    openModal(url, alt);
  };

  return (
    <div className={css.card} onClick={handleClick}>
      <img src={url} alt={alt} className={css.image} />
    </div>
  );
}