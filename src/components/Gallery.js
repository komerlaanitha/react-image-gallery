import React, { useState } from "react";
import ImageCard from "./ImageCard";

const images = [
  { id: 1, category: "nature", url: "https://picsum.photos/300?random=1" },
  { id: 2, category: "city", url: "https://picsum.photos/300?random=2" },
  { id: 3, category: "people", url: "https://picsum.photos/300?random=3" },
  { id: 4, category: "nature", url: "https://picsum.photos/300?random=4" },
  { id: 5, category: "city", url: "https://picsum.photos/300?random=5" },
  { id: 6, category: "people", url: "https://picsum.photos/300?random=6" },
];

function Gallery() {
  const [filter, setFilter] = useState("all");

  const filteredImages =
    filter === "all" ? images : images.filter((img) => img.category === filter);

  return (
    <div>
      <div className="flex justify-center mb-4 gap-3">
        {["all", "nature", "city", "people"].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded ${
              filter === cat ? "bg-blue-600 text-white" : "bg-gray-200"
            }`}
          >
            {cat.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {filteredImages.map((img) => (
          <ImageCard key={img.id} image={img} />
        ))}
      </div>
    </div>
  );
}

export default Gallery;
