import React from "react";

const ProductThumbnail = ({
  fullImage,
  thumbnail,
  setCurrentImage,
  isActive,
}) => {
  return (
    <button onClick={() => setCurrentImage(fullImage)}>
      <figure className={`product-thumbnail ${isActive ? "active" : ""}`}>
        <img src={thumbnail} />
      </figure>
    </button>
  );
};

export default ProductThumbnail;
