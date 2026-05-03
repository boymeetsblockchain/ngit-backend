const bcrypt = require("bcryptjs");

const salt = 12;

const hashedDataFunction = async (password, authTToken, imageUrl) => {
  console.log("Original Password:", password);
  console.log("Original Auth Token:", authTToken);
  console.log("Original Image URL:", imageUrl);
  try {
    const [hashedPassword, hashedAuthToken, hashedImageUrl] = await Promise.all(
      [
        bcrypt.hash(password, salt).then((hash) => {
          password = hash;
        }),
        bcrypt.hash(authTToken, salt).then((hash) => {
          authToken = hash;
        }),
        bcrypt.hash(imageUrl, salt).then((hash) => {
          imageUrl = hash;
        }),
      ],
    );

    console.log("Hashed Password:", hashedPassword);
    console.log("Hashed Auth Token:", hashedAuthToken);
    console.log("Hashed Image URL:", hashedImageUrl);

    return {
      hashedPassword,
      hashedAuthToken,
      hashedImageUrl,
    };
  } catch (error) {
    console.error("Error hashing data:", error);
  }
};

module.exports = hashedDataFunction;
