/**
 * Backend থেকে আসা image path কে proper URL এ convert করে
 * @param {string} imagePath - Backend থেকে আসা image path (যেমন: "uploads/1764128879177-901900096.webp")
 * @returns {string} - Proper image path
 */
const getImagePath = (imagePath) => {
  // যদি imagePath না থাকে, তাহলে default placeholder return করবে
  if (!imagePath) {
    return "/src/assets/placeholder.webp";
  }

  // যদি imagePath already full URL হয় (http/https দিয়ে শুরু), তাহলে সেটাই return করবে
  if (imagePath.startsWith("http://") || imagePath.startsWith("https://")) {
    return imagePath;
  }

  // Backend path: "uploads/1764128879177-901900096.webp"
  // Vite dev server path: "/src/assets/uploads/1764128879177-901900096.webp"
  const finalPath = `/src/assets/${imagePath}`;
  return finalPath;
};

export { getImagePath };
