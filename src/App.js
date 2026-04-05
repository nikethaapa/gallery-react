import React from "react";
import images from "./data";
import ImageCard from "./component/card";
import "./App.css";

function App() {
  return (
    <>
      <div className="container">
        <h1 className="title">Image Gallery</h1>

        <div className="grid">
          {images.map((img) => (
            <ImageCard
              key={img.id}
              url={img.url}
              title={img.title}
              description={img.description}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default App;