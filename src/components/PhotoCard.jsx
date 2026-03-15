import React from "react";

function PhotoCard({ photo, favourites, dispatch }) {

  const isFav = favourites.includes(photo.id);

  const toggleFavourite = () => {
    dispatch({
      type: "TOGGLE",
      payload: photo.id,
    });
  };

  return (

    <div className="
    bg-white
    rounded-xl
    shadow-md
    overflow-hidden
    hover:shadow-2xl
    hover:scale-105
    transition
    duration-300
    ">

      <img
        src={photo.download_url}
        alt={photo.author}
        loading="lazy"
        className="w-full h-48 object-cover"
      />

      <div className="p-4 flex justify-between items-center">

        <p className="text-sm font-semibold text-gray-700 truncate">
          {photo.author}
        </p>

        <button
          onClick={toggleFavourite}
          title="Add to favourites"
          className="text-xl hover:scale-125 transition"
        >
          {isFav ? "❤️" : "🤍"}
        </button>

      </div>

    </div>

  );
}

export default React.memo(PhotoCard);