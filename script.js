const productsContainer = document.getElementById("productsContainer");

const modal = document.getElementById("modal");
const closeBtn = document.getElementById("closeBtn");

const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalPrice = document.getElementById("modalPrice");

fetch("https://fakestoreapi.com/products")
  .then(response => response.json())
  .then(data => {

    data.forEach(product => {

      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <img src="${product.image}" alt="">
        <h3>${product.title}</h3>
        <p>$${product.price}</p>

        <button onclick="showMore(${product.id})">
          See More
        </button>
      `;

      productsContainer.appendChild(card);

    });

  });

function showMore(id){

  fetch(`https://fakestoreapi.com/products/${id}`)
    .then(response => response.json())
    .then(product => {

      modalImage.src = product.image;
      modalTitle.textContent = product.title;
      modalDescription.textContent = product.description;
      modalPrice.textContent = `$${product.price}`;

      modal.classList.remove("hidden");

    });

}

closeBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
});

modal.addEventListener("click", (e) => {

  if(e.target === modal){
    modal.classList.add("hidden");
  }

});