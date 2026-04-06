import { Trash2, Plus, Minus } from "lucide-react";
import { useState } from "react";
import { getProductImageUrl } from "utils/imageHelper";

export default function CartItemComponent({
    item,
    onUpdate,
    onDelete,
    loading,
}) {
    const [quantity, setQuantity] = useState(item.quantity);

    const handleQuantityChange = (newQuantity) => {
        if (newQuantity > 0) {
            setQuantity(newQuantity);
            onUpdate(item.id, newQuantity);
        }
    };

    const handleDelete = () => {
        if (window.confirm("Remove this item from cart?")) {
            onDelete(item.id);
        }
    };

    // Get product data
    const product = item.product || {};

    // Get price - try different possible field names
    const productPrice =
        item.price || product?.sale_price || product?.price || 0;

    // Get product name - try different field names
    const productName = product?.name || product?.title || "Product";

    // Get stock
    const productStock = product?.stock || 0;

    // Get image using helper function
    const productImage = getProductImageUrl(product);
    const subtotal = productPrice * quantity;

    return (
        <div className="flex gap-4 py-4 border-b border-neutral-200 hover:bg-neutral-50 transition-colors">
            {/* Product Image */}
            <div className="flex-shrink-0 w-20 h-20 bg-neutral-100 rounded-lg overflow-hidden">
                <img
                    src={productImage}
                    alt={productName}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                        e.target.src = "/placeholder-product.jpg";
                    }}
                />
            </div>

            {/* Product Details */}
            <div className="flex-grow">
                <h3 className="font-semibold text-neutral-900">
                    {productName}
                </h3>
                <p className="text-sm text-neutral-500 mt-1">
                    Stock: {productStock}
                </p>
                <p className="text-sm font-medium text-yellow-600 mt-2">
                    IDR {productPrice?.toLocaleString("id-ID")}
                </p>
            </div>

            {/* Quantity Control */}
            <div className="flex items-center gap-2">
                <button
                    onClick={() => handleQuantityChange(quantity - 1)}
                    disabled={quantity <= 1 || loading}
                    className="p-1 hover:bg-neutral-100 rounded disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Decrease quantity"
                >
                    <Minus size={18} className="text-neutral-600" />
                </button>
                <span className="w-8 text-center font-medium">{quantity}</span>
                <button
                    onClick={() => handleQuantityChange(quantity + 1)}
                    disabled={loading}
                    className="p-1 hover:bg-neutral-100 rounded disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Increase quantity"
                >
                    <Plus size={18} className="text-neutral-600" />
                </button>
            </div>

            {/* Subtotal */}
            <div className="flex flex-col items-end gap-2 min-w-[100px]">
                <p className="font-semibold text-neutral-900">
                    IDR {subtotal?.toLocaleString("id-ID")}
                </p>
                <button
                    onClick={handleDelete}
                    disabled={loading}
                    className="p-1 hover:bg-red-50 text-red-600 rounded disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    title="Remove from cart"
                >
                    <Trash2 size={18} />
                </button>
            </div>
        </div>
    );
}
