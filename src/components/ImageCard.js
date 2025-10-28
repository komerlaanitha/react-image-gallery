import React from "react";

function ImageCard({ image }) {
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-xl transition overflow-hidden">
      <img src={image.url} alt={image.category} className="w-full h-56 object-cover" />
      <div className="p-2 text-center text-gray-600">{image.category}</div>
    </div>
  );
}

export default ImageCard;
