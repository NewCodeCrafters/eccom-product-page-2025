import React, { useState } from "react";
import ProductThumbnail from "./ProductThumbnail";

const ProductPreview = () => {
  const [currentImage, setCurrentImage] = useState(
    "/images/image-product-1.jpg"
  );
  const dummyImages = [
    {
      thumbnail: "/images/image-product-1-thumbnail.jpg",
      fullImage: "/images/image-product-1.jpg",
    },
    {
      thumbnail: "/images/image-product-2-thumbnail.jpg",
      fullImage: "/images/image-product-2.jpg",
    },
    {
      thumbnail: "/images/image-product-3-thumbnail.jpg",
      fullImage: "/images/image-product-3.jpg",
    },
    {
      thumbnail: "/images/image-product-4-thumbnail.jpg",
      fullImage: "/images/image-product-4.jpg",
    },
  ];
  return (
    <div>
      <figure className="product-image">
        <img src={currentImage} />
      </figure>

      <div className="product-thumbnails">
        {dummyImages.map((image) => (
          <ProductThumbnail
            fullImage={image.fullImage}
            isActive={currentImage === image.fullImage}
            setCurrentImage={setCurrentImage}
            thumbnail={image.thumbnail}
            key={image.thumbnail}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductPreview;
