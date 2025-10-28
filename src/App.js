import React from "react";
import Gallery from "./components/Gallery";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center mb-6">React Image Gallery</h1>
      <Gallery />
    </div>
  );
}

export default App;
