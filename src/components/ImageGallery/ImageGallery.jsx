import ImageCard from "../ImageCard/ImageCard";
import css from "./ImageGallery.module.css";

export default function ImageGallery({ posts, openModal }) {
  if (!posts || posts.length === 0) return null;

  return (
    <div className={css.container}>
      <ul className={css.gallery}>
        {posts.map((post) => (
          <li key={post.id} className={css.galleryItem}>
            <ImageCard
              url={post.urls.small}
              alt={post.alt_description || "Image"}
              openModal={openModal}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}