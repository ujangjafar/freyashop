/**
 * Get proper product image URL from media or product data
 * Handles various file_path formats and fallback to placeholder
 */
export function getProductImageUrl(product) {
    if (!product) return "/placeholder-product.jpg";

    // Try media array first
    if (
        product.media &&
        Array.isArray(product.media) &&
        product.media.length > 0
    ) {
        let filePath = product.media[0].file_path || product.media[0].path;

        if (filePath) {
            // If path already starts with /, use as is
            if (filePath.startsWith("/")) return filePath;

            // If path contains uploads/, it's already relative to storage root
            if (filePath.includes("uploads/")) {
                return `/storage/${filePath}`;
            }

            // If it's just a filename, assume it's in uploads/products
            if (!filePath.includes("/")) {
                return `/storage/uploads/products/${filePath}`;
            }

            // Otherwise assume it's relative to storage
            return `/storage/${filePath}`;
        }
    }

    // Handle product_images - could be array or JSON string
    if (product.product_images) {
        let imageArray = product.product_images;

        // If it's a string (JSON), parse it
        if (typeof imageArray === "string") {
            try {
                imageArray = JSON.parse(imageArray);
            } catch (e) {
                // If parsing fails, treat as single string path
                return imageArray.startsWith("/")
                    ? imageArray
                    : `/storage/${imageArray}`;
            }
        }

        // Now handle as array
        if (Array.isArray(imageArray) && imageArray.length > 0) {
            const imagePath = imageArray[0];

            // If it's already a full URL (starts with http), return as is
            if (
                imagePath &&
                typeof imagePath === "string" &&
                imagePath.startsWith("http")
            ) {
                return imagePath;
            }

            // If it's a relative path starting with /, return as is
            if (
                imagePath &&
                typeof imagePath === "string" &&
                imagePath.startsWith("/")
            ) {
                return imagePath;
            }

            // Otherwise, assume it's relative to storage
            if (imagePath && typeof imagePath === "string") {
                return `/storage/${imagePath}`;
            }
        }
    }

    return "/placeholder-product.jpg";
}
