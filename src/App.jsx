import { useState, useEffect } from "react";
import "./App.css";
import SearchBar from "./components/SearchBar/SearchBar";
import ImageGallery from "./components/ImageGallery/ImageGallery";
import Loader from "./components/Loader/Loader";
import LoadMoreBtn from "./components/LoadMoreBtn/LoadMoreBtn";
import ErrorMessage from "./components/ErrorMessage/ErrorMessage";
import ImageModal from "./components/ImageModal/ImageModal";

const searchImages = async (query, page) => {
  const response = await fetch(
    `https://api.unsplash.com/search/photos?query=${query}&per_page=24&page=${page}`,
    {
      headers: {
        Authorization: "Client-ID 5nZCHC8kBq8Vc_xdk2tmDAMdpneALlrsNgGt2Ekq__4",
      },
    }
  );
  return response.json();
};

function App() {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPicture, setCurrentPicture] = useState({ url: "", alt: "" });

  useEffect(() => {
    if (!searchValue) return;

    const fetchImages = async () => {
      setLoading(true);
      setError(false);

      try {
        const data = await searchImages(searchValue, page);
        
        if (data.results.length === 0) {
          setError(true);
          setPosts([]);
        } else {
          setPosts((prev) => (page === 1 ? data.results : [...prev, ...data.results]));
          setTotalPages(data.total_pages);
        }
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchImages();
  }, [searchValue, page]);

  const handleSearch = (searchTerm) => {
    setSearchValue(searchTerm);
    setPage(1);
    setPosts([]);
  };

  const handleLoadMore = () => {
    setPage((prev) => prev + 1);
  };

  const openModal = (url, alt) => {
    setCurrentPicture({ url, alt });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div>
      <SearchBar onSubmit={handleSearch} />
      
      {error ? (
        <ErrorMessage />
      ) : (
        <ImageGallery posts={posts} openModal={openModal} />
      )}

      {loading && <Loader />}

      {posts.length > 0 && page < totalPages && !loading && (
        <LoadMoreBtn onLoadMore={handleLoadMore} />
      )}

      {isModalOpen && (
        <ImageModal
          modalIsOpen={isModalOpen}
          closeModal={closeModal}
          currentPicture={currentPicture}
        />
      )}
    </div>
  );
}

export default App;