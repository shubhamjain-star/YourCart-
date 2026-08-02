import React, { useEffect, useState, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getProductById } from "../api/productApi";
import ProductDetailsShimmer from "../components/common/ProductDetailShimmer";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const isMounted = useRef(true);

  useEffect(() => {
    isMounted.current = true;

    async function fetchProduct() {
      try {
        setLoading(true);
        const data = await getProductById(id);
        if (isMounted.current) {
          setProduct(data);
          setSelectedImage(data?.thumbnail || data?.images?.[0] || "");
        }
      } catch (err) {
        if (isMounted.current) {
          setError("Failed to load product details.");
        }
        console.error("Fetch Product Error:", err);
      } finally {
        if (isMounted.current) {
          setLoading(false);
        }
      }
    }

    fetchProduct();

    return () => {
      isMounted.current = false;
    };
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    // Dispatch to Redux or invoke Context action here
    console.log(`Added ${quantity} of ${product.title} to cart.`);
  };

  if (loading) {
    return <ProductDetailsShimmer />;
  }

  if (error || !product) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-12 transition-colors duration-300">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 px-4 py-2 bg-slate-200 text-slate-800 rounded-lg hover:bg-slate-300 transition-colors dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 font-medium text-sm flex items-center gap-2"
        >
          ← Back
        </button>

        <div className="p-8 border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/20 rounded-2xl text-center">
          <h2 className="text-red-600 dark:text-red-400 text-xl font-semibold">
            {error || "Product not found."}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
            The item you are looking for might have been removed or is temporarily unavailable.
          </p>
        </div>
      </div>
    );
  }

  const imagesList = product.images && product.images.length > 0 
    ? product.images 
    : [product.thumbnail];

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 transition-colors duration-300 text-slate-900 dark:text-slate-100">
      {/* Navigation Top Bar */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={() => navigate(-1)}
          className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors font-medium text-sm flex items-center gap-2"
        >
          ← Back
        </button>

        <span className="text-xs uppercase tracking-wider px-3 py-1 bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 font-bold rounded-full border border-blue-200 dark:border-blue-800">
          {product.category}
        </span>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 items-start">
        {/* Gallery Section */}
        <div className="space-y-4">
          <div className="aspect-square w-full rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-50 dark:bg-slate-900 flex items-center justify-center p-4">
            <img
              src={selectedImage}
              alt={product.title}
              className="max-h-full max-w-full object-contain transition-all duration-300 hover:scale-105"
            />
          </div>

          {/* Thumbnail Strip */}
          {imagesList.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
              {imagesList.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`w-20 h-20 rounded-xl border-2 overflow-hidden flex-shrink-0 bg-slate-50 dark:bg-slate-900 transition-all ${
                    selectedImage === img
                      ? "border-blue-600 dark:border-blue-500 shadow-md scale-95"
                      : "border-slate-200 dark:border-slate-800 opacity-70 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Meta & Actions */}
        <div className="space-y-6">
          <div>
            <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-1">
              {product.brand || "Generic"}
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              {product.title}
            </h1>
            
            <div className="flex items-center gap-4 mt-3">
              <span className="flex items-center gap-1 text-sm font-semibold text-amber-500">
                ⭐ {product.rating}
              </span>
              <span className="text-xs text-slate-400 dark:text-slate-500">|</span>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                SKU: {product.sku || "N/A"}
              </span>
              <span className="text-xs text-slate-400 dark:text-slate-500">|</span>
              <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${
                product.stock > 0 
                  ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-400" 
                  : "bg-red-100 text-red-800 dark:bg-red-950/60 dark:text-red-400"
              }`}>
                {product.availabilityStatus || (product.stock > 0 ? "In Stock" : "Out of Stock")}
              </span>
            </div>
          </div>

          {/* Pricing */}
          <div className="flex items-baseline gap-3 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800">
            <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
              ${product.price}
            </span>
            {product.discountPercentage > 0 && (
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-1 rounded-md border border-emerald-200 dark:border-emerald-800">
                {product.discountPercentage}% OFF
              </span>
            )}
          </div>

          <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
            {product.description}
          </p>

          {/* Quantity & CTA */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden bg-white dark:bg-slate-800">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-3.5 py-2.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors font-bold"
              >
                -
              </button>
              <span className="px-4 py-2.5 text-sm font-semibold min-w-[2.5rem] text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="px-3.5 py-2.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors font-bold"
              >
                +
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
              className="flex-1 py-3 px-6 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 dark:disabled:bg-slate-800 disabled:cursor-not-allowed text-white font-semibold text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
            >
              Add to Cart
            </button>
          </div>

          {/* Specs Grid */}
          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-200 dark:border-slate-800 text-xs">
            <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl">
              <span className="text-slate-400 block mb-0.5">Shipping</span>
              <span className="font-semibold">{product.shippingInformation || "Standard"}</span>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl">
              <span className="text-slate-400 block mb-0.5">Warranty</span>
              <span className="font-semibold">{product.warrantyInformation || "None"}</span>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl">
              <span className="text-slate-400 block mb-0.5">Return Policy</span>
              <span className="font-semibold">{product.returnPolicy || "N/A"}</span>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl">
              <span className="text-slate-400 block mb-0.5">Dimensions</span>
              <span className="font-semibold">
                {product.dimensions
                  ? `${product.dimensions.width}×${product.dimensions.height}×${product.dimensions.depth} cm`
                  : "N/A"}
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-16 pt-10 border-t border-slate-200 dark:border-slate-800">
        <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white">
          Customer Reviews
        </h2>

        {product.reviews && product.reviews.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            {product.reviews.map((review, index) => (
              <div
                key={index}
                className="border rounded-2xl p-5 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 space-y-2"
              >
                <div className="flex justify-between items-center">
                  <h3 className="font-semibold text-sm text-slate-900 dark:text-white">
                    {review.reviewerName}
                  </h3>
                  <span className="text-xs text-slate-400">
                    {new Date(review.date).toLocaleDateString()}
                  </span>
                </div>

                <div className="text-amber-400 text-xs">
                  {"★".repeat(review.rating)}
                  {"☆".repeat(5 - review.rating)}
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {review.comment}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            No reviews yet for this product.
          </p>
        )}
      </div>
    </div>
  );
}