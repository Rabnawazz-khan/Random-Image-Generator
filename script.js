const imageContainer = document.getElementById("image-container");
const generateBtn = document.getElementById("generate-btn");

const ACCESS_KEY = "QZt4-9xSnhxEdrKf3Zz1Kvz_E-XnF-Zxx3nXn7XbRwo"; 

generateBtn.addEventListener("click", () => {
  imageContainer.innerHTML = ""; 
  fetchImages();
});

async function fetchImages() {
  try {
    generateBtn.innerText = "Loading...";
    const response = await fetch(
      `https://api.unsplash.com/photos/random?count=9&client_id=${ACCESS_KEY}`
    );
    const data = await response.json();

    data.forEach((photo) => {
      const img = document.createElement("img");
      img.src = photo.urls.small;
      img.alt = photo.alt_description || "Random Image";
      imageContainer.appendChild(img);
    });

    generateBtn.innerText = "🎨 Generate Images";
  } catch (error) {
    console.error("Error fetching images:", error);
    generateBtn.innerText = "Try Again";
  }
}
