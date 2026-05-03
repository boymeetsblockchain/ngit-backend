const bcrypt = require("bcryptjs");

const salt = 10;

const hashedDataFunction = async (password, authToken, imageUrl) => {
  console.log("--- Starting Hash Process ---");

  try {
    // FIX: Return the promises directly. Promise.all will collect the actual hashes.
    const [hashedPassword, hashedAuthToken, hashedImageUrl] = await Promise.all(
      [
        bcrypt.hash(password, salt),
        bcrypt.hash(authToken, salt),
        bcrypt.hash(imageUrl, salt),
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
    throw error; // Better to throw so the calling function knows it failed
  }
};

module.exports = hashedDataFunction;
