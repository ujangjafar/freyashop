// Test script untuk memverifikasi imageHelper logic
const testProduct = {
  product_images:
    '["http://127.0.0.1:8000/storage/uploads/user-1/dress-satin-1771832461.jpg"]',
};

console.log("Input:", testProduct.product_images);

// Test parsing
try {
  const parsed = JSON.parse(testProduct.product_images);
  console.log("Parsed array:", parsed);
  console.log("First image:", parsed[0]);
  console.log("Is full URL:", parsed[0].startsWith("http"));
} catch (e) {
  console.log("Parse error:", e.message);
}
