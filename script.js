const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if(window.scrollY > header.offsetHeight){
        header.classList.add("sticky")
    }else{
        header.classList.remove("sticky")
    }
})

const randomImages = []

function generateRandomImages(count) {
  const container = document.getElementById("container");
  const boxes = container.querySelectorAll("div"); // select the 3 divs inside container

  // clear previous images in each box
  boxes.forEach((box) => (box.innerHTML = ""));

  for (let i = 0; i < count; i++) {
    const randomWidth = Math.floor(Math.random() * 500) + 1500;

    // Random height between 200–500px
    const randomHeight = Math.floor(Math.random() * 500) + 1500;

    const img = document.createElement("img");
    const randomSeed = Math.floor(Math.random() * 10000);

    // Use Picsum Photos with randomized dimensions
    img.src = `https://picsum.photos/${randomWidth}/${randomHeight}?random=${randomSeed}`;
    img.loading = "eager"
    img.onload = () => img.classList.add("loaded");

    // distribute images evenly among the boxes
    randomImages.forEach((image, index) => {
        const imageWrapper = document.createElement("div")
        imageWrapper.classList.add("image-wrapper")
        const targetBox = boxes[index % boxes.length];
        targetBox.appendChild(image);
    })

    randomImages.push(img);
  }
}

const sentinel = document.getElementById("sentinel");
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
    if (entry.isIntersecting) {
        generateRandomImages(12); // Load more images when reaching bottom
    }
    });
});

// Start observing sentinel
observer.observe(sentinel);
generateRandomImages(12)