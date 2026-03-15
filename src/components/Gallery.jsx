import { useState, useReducer, useMemo, useEffect } from "react";
import useFetchPhotos from "../hooks/useFetchPhotos";
import { favouriteReducer } from "../reducer/favouriteReducer";
import PhotoCard from "./PhotoCard";
import SearchBar from "./SearchBar";
import SkeletonCard from "./SkeletonCard";

function Gallery() {

  const { photos, loading, error } = useFetchPhotos();

  const [search, setSearch] = useState("");
  const [showFav, setShowFav] = useState(false);

  const [favourites, dispatch] = useReducer(
    favouriteReducer,
    JSON.parse(localStorage.getItem("favourites")) || []
  );

  useEffect(() => {
    localStorage.setItem("favourites", JSON.stringify(favourites));
  }, [favourites]);

  const filteredPhotos = useMemo(() => {

    let result = photos.filter((photo) =>
      photo.author.toLowerCase().includes(search)
    );

    if (showFav) {
      result = result.filter((photo) =>
        favourites.includes(photo.id)
      );
    }

    return result;

  }, [photos, search, favourites, showFav]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {Array(8).fill(0).map((_, index) => (
          <SkeletonCard key={index} />
        ))}

      </div>
    );
  }

  if (error) {
    return (
      <p className="text-center mt-10 text-red-500">
        {error}
      </p>
    );
  }

  return (

    <div className="max-w-7xl mx-auto px-4 py-10">

      <SearchBar search={search} setSearch={setSearch} />

      <div className="flex justify-center mb-6">

        <button
          onClick={() => setShowFav(!showFav)}
          className="px-5 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition"
        >
          {showFav ? "Show All Photos" : "Show Favourites"}
        </button>

      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {filteredPhotos.length === 0 ? (

          <div className="col-span-full text-center py-20">

            <p className="text-5xl mb-4">🔍</p>

            <p className="text-xl font-semibold text-gray-600">
              No photos found
            </p>

            <p className="text-gray-500 mt-2">
              Try searching with another author name
            </p>

          </div>

        ) : (

          filteredPhotos.map((photo) => (
            <PhotoCard
              key={photo.id}
              photo={photo}
              favourites={favourites}
              dispatch={dispatch}
            />
          ))

        )}

      </div>

    </div>

  );
}

export default Gallery;