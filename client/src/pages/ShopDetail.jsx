import BaseLayout from "components/Layouts/BaseLayout";
import useProduct from "hooks/repositories/useProduct";
import useCartStore from "hooks/stores/useCartStore";
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { formatThousand } from "utils";

const PLACEHOLDER_IMG = "https://placehold.co/600x600?text=No+Image";

export default function ShopDetail() {
  const params = useParams();
  const { addToCart } = useCartStore();

  const { slug } = params;
  const { data: productData, loading } = useProduct(slug);

  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(null);

  useEffect(() => {
    if (productData?.product_images?.length > 0) {
      setActiveImage(productData.product_images[0]);
    }
  }, [productData]);

  const handleDecrease = () => {
    setQuantity((prev) => {
      if (prev === 1) return 1;
      return prev - 1;
    });
  };

  const handleIncrease = () => {
    setQuantity((prev) => prev + 1);
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return (
    <BaseLayout>
      <div className="custom-container py-12">
        {/* top detail */}
        <div className="xl:flex gap-24">
          {/* image */}
          <div className="flex gap-4 xl:w-1/2">
            <div className="space-y-4">
              {productData?.product_images?.length > 0 ? (
                productData.product_images.map((productImage, index) => (
                  <img
                    key={index}
                    onClick={() => setActiveImage(productImage)}
                    className={`w-[100px] h-[100px] object-cover object-center rounded-xl cursor-pointer border-2 transition-all ${
                      activeImage === productImage
                        ? "border-black opacity-100"
                        : "border-transparent opacity-60 hover:opacity-90"
                    }`}
                    src={productImage}
                    alt={`Thumbnail ${index + 1}`}
                    onError={(e) => { e.target.src = PLACEHOLDER_IMG; }}
                  />
                ))
              ) : (
                <img
                  className="w-[100px] h-[100px] object-cover object-center rounded-xl"
                  src={PLACEHOLDER_IMG}
                  alt="No image"
                />
              )}
            </div>
            <div className="flex-1">
              <img
                className="rounded-xl xl:h-[530px] w-full object-cover object-center"
                src={activeImage || PLACEHOLDER_IMG}
                alt={productData?.title || "Product image"}
                onError={(e) => { e.target.src = PLACEHOLDER_IMG; }}
              />
            </div>
          </div>
          {/* content */}
          <div className="space-y-4 xl:w-1/2">
            <h1 className="xl:text-3xl">{productData?.title}</h1>
            {productData?.sale_price ? (
              <div>
                <small className="text-error text-xl">
                  <s>IDR {formatThousand(productData?.price)}</s>
                </small>
                <p className="xl:text-5xl">
                  IDR {formatThousand(productData?.sale_price)}
                </p>
              </div>
            ) : (
              <p className="xl:text-5xl">
                IDR {formatThousand(productData?.price)}
              </p>
            )}
            <p className="text-secondary xl:text-lg">{productData?.excerpt}</p>
            {/* btn quantity */}
            <div className="pt-12 space-y-6">
              <div className="inline-flex justify-start rounded-lg overflow-hidden border-2 border-black">
                <button onClick={handleDecrease} className="p-3 px-6">
                  -
                </button>
                <input
                  className="w-[60px] text-center focus:outline-none bg-black text-white font-semibold"
                  type="text"
                  value={quantity}
                  onChange={(e) =>
                    setQuantity(
                      isNaN(parseInt(e.target.value))
                        ? 1
                        : parseInt(e.target.value)
                    )
                  }
                />
                <button onClick={handleIncrease} className="p-3 px-6">
                  +
                </button>
              </div>
              <button
                onClick={() => addToCart(productData?.id, quantity)}
                className="btn btn-primary btn-block btn-lg"
              >
                Add to Cart
              </button>
              <div className="space-y-4">
                <p>or Get this product from marketplace</p>
                <div className="flex items-center gap-4">
                  <img src="/assets/images/shopee.png" alt="" />
                  <img src="/assets/images/tokopedia.png" alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* bottom detail */}
        <div className=" max-w-full mt-12">
          <h2 className="text-2xl font-medium mb-4">Details</h2>
          <div
            className="prose"
            dangerouslySetInnerHTML={{ __html: productData?.description }}
          ></div>
        </div>
        <div className="mt-12">
          <div className="grid grid-cols-4 gap-4">
            {productData?.product_images?.map((productImage, index) => {
              return (
                <img
                  src={productImage}
                  key={index}
                  className="rounded-xl"
                  alt=""
                />
              );
            })}
          </div>
        </div>
      </div>
    </BaseLayout>
  );
}
