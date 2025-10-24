document.addEventListener("DOMContentLoaded", function () {
  const images = [
    "asset/banners-img/Group 1000004758 (1).jpg",
    "asset/banners-img/Group 1000004758.jpg",
    "asset/banners-img/Group 1000004759.jpg",
    "asset/banners-img/Group 1000004760.jpg",
    "asset/banners-img/Group 1000004761.png",
    "asset/banners-img/Group 1000004762.png",
  ];
  let currentIndex = 0;
  const banner = document.getElementById("banner");

  function showImage(index) {
    // Add loading state
    banner.classList.add("loading");

    // Create temporary image to check when loading is complete
    const tempImage = new Image();
    tempImage.src = images[index];

    tempImage.onload = function () {
      // Remove loading state and set background
      banner.style.backgroundImage = `url("${images[index]}")`;
      setTimeout(() => {
        banner.classList.remove("loading");
      },500); // Keep effect visible briefly after load
    };
  }
  function nextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    showImage(currentIndex);
  }
  function previousImage() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showImage(currentIndex);
  }
  window.nextImage = nextImage;
  window.previousImage = previousImage;
  showImage(currentIndex);
  setInterval(nextImage, 3000); 

});


const container = document.querySelector('.images');
const images = Array.from(container.children);

  images.forEach(img => {
    const clone = img.cloneNode(true);
    container.appendChild(clone);
  });

  let position = 0;
  const speed = 1; 
  const direction = -1; 

  function animate() {
    position += direction * speed;
    container.style.transform = `translateX(${position}px)`;

    const totalWidth = container.scrollWidth / 2;


    if (Math.abs(position) >= totalWidth) {
      position = 0;
    }

    requestAnimationFrame(animate);
  }

  animate();



function toggleSwitch() {
  const hamburgerIcon = document.getElementById("hamburgerIcon");
  const closeIcon = document.getElementById("closeIcon");
  const menu = document.getElementById("mobileMenu");
  console.log("click",hamburgerIcon)
  if(!menu){
    console.log("menu element is not found ")
    return;
  }

  const isMenuVisible = menu.style.display === "block";

 menu.style.display=isMenuVisible?"none":"block";
 hamburgerIcon.style.display = isMenuVisible ? "block" : "none";
closeIcon.style.display = isMenuVisible ? "none" : "block";

  
}

