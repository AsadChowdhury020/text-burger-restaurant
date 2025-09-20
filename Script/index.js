const loadCategories = () => {
  const url = "https://taxi-kitchen-api.vercel.app/api/v1/categories";

  fetch(url)
    .then((response) => response.json())
    .then((data) => displayCategories(data.categories));
};

const displayCategories = (categories) => {
  const categoryContainer = document.getElementById("category-container");
  categoryContainer.innerHTML = "";

  for (let category of categories) {
    const categoryCard = document.createElement("div");
    categoryCard.innerHTML = `
          <button id = "category_btn-${category.id}" onclick = 'loadFoods(${category.id})' class="btn btn-block justify-start shadow btn-category">
            <img
              src="${category.categoryImg}"
              alt=""
              class="w-10"
            />${category.categoryName}
          </button>
        `;
    categoryContainer.append(categoryCard);
  }
};

const loadFoods = (id) => {
  showSpinner();
  const url = `https://taxi-kitchen-api.vercel.app/api/v1/categories/${id}`;
  fetch(url)
    .then((response) => response.json())
    .then((data) => displayFoods(data.foods));

  activeClassFunctionality(id);
};
const loadRandomFoods = () => {
  const url = "https://taxi-kitchen-api.vercel.app/api/v1/foods/random";
  fetch(url)
    .then((response) => response.json())
    .then((data) => displayFoods(data.foods));
};

const displayFoods = (foods) => {
  const foodContainer = document.getElementById("food-container");
  foodContainer.innerHTML = "";

  for (let food of foods) {
    const foodCard = document.createElement("div");
    foodCard.innerHTML = `
      <div onclick = 'loadFoodDetails(${food.id})' class="p-5 bg-white flex gap-3 shadow rounded-xl">
            <div class="img flex-1">
              <img
                src="${food.foodImg}"
                alt=""
                class="w-[160px] rounded-xl h-[160px] object-cover food_img"
              />
            </div>
            <div class="flex-2">
              <h1 class="text-xl font-bold food_title">
                ${food.title}
              </h1>

              <div class="badge badge-warning">${food.category}</div>

              <div class="divider divider-end">
                <h2 class="text-yellow-600 font-semibold">
                  $ <span class="food_price">${food.price}</span> BDT
                </h2>
              </div>

              <button onclick = "event.stopPropagation(); addToCardBtn(this)" class="btn btn-warning">   
                <i class="fa-solid fa-square-plus"></i>
                Add This Item
              </button>
            </div>
          </div>
    `;
    foodContainer.append(foodCard);
  }
  hideSpinner();
};

const loadFoodDetails = (id) => {
  const url = `https://taxi-kitchen-api.vercel.app/api/v1/foods/${id}`;
  fetch(url)
    .then((response) => response.json())
    .then((data) => displayFoodDetails(data.details));
};
const displayFoodDetails = (food) => {
  //console.log(food)
  const detailsContainer = document.getElementById("details_container");
  detailsContainer.innerHTML = `
<div class="card bg-base-100 shadow-sm">
  <figure class="w-full h-56">
    <img 
      src="${food.foodImg}"
      alt=""
      class="w-full h-full object-cover"
    />
  </figure>
  <div class="card-body">
    <!-- Title + Area in one row -->
    <div class="flex justify-between items-center">
      <h2 class="card-title">${food.title}</h2>
      <div class="badge badge-secondary">${food.area}</div>
    </div>

    <p></p>

    <div class="card-actions justify-center mt-3">
      <a href = "${food.video}" target = "_blank" class="badge badge-outline text-sm p-5 bg-slate-500 font-bold">Watch Video</a>
    </div>
  </div>
</div>      
   `;

  document.getElementById("my_modal_1").showModal();
};

const activeClassFunctionality = (id) => {
  // Remove previous active
  const previousActiveButton = document.getElementsByClassName("btn-category");
  for (let prev of previousActiveButton) {
    prev.classList.remove("active");
  }

  // Add active button
  const currentBtn = document.getElementById(`category_btn-${id}`);
  currentBtn.classList.add("active");
};

const showSpinner = () => {
  // hide food container and show spinner
  document.getElementById("loading_spinner").classList.remove("hidden");
  document.getElementById("food-container").classList.add("hidden");
};
const hideSpinner = () => {
  // Show food container and hide spinner
  document.getElementById("loading_spinner").classList.add("hidden");
  document.getElementById("food-container").classList.remove("hidden");
};

let cardItems = [];
let totalAmount = 0;
const addToCardBtn = (btn) => {
  // console.log('Clicked', btn) ;
  const card = btn.parentNode.parentNode;
  // console.log(card)
  const foodTitle = card.querySelector(".food_title").innerText;
  const foodImage = card.querySelector(".food_img").src;
  const foodPriceStr = card.querySelector(".food_price").innerText;
  const foodPriceNumber = Number(foodPriceStr);
  // console.log(foodTitle, foodImage,foodPriceStr,  foodPriceNumber) ;
  const selectedItem = {
    id: cardItems.length + 1,
    foodTitle: foodTitle,
    foodImage: foodImage,
    foodPriceNumber: foodPriceNumber,
  };
  cardItems.push(selectedItem);
  totalAmount = totalAmount + foodPriceNumber;
  // console.log(cardItems) ;
  displayCard();
  displayTotalAmount();
};

const displayCard = () => {
  const cartContainer = document.getElementById("cart-container");
  cartContainer.innerHTML = "";
  for (let item of cardItems) {
    const newItem = document.createElement("div");
    newItem.innerHTML = `
    <div class="p-1 bg-white flex gap-3 shadow rounded-xl relative">
            <div class="img">
            <span class = "hidden cart_id" >${item.id}</span>
              <img
                src="${item.foodImage}"
                alt=""
                class="w-[50px] rounded-xl h-[50px] object-cover"
              />
            </div>
            <div class="flex-1">
              <h1 class="food_title text-xs font-bold">
                ${item.foodTitle}
              </h1>

              <div class="">
                <h2 class="text-yellow-600 font-semibold">
                  $ <span class="item_price">${item.foodPriceNumber}</span> BDT
                </h2>
              </div>
            </div>
            <div onclick = 'removeCart(this)'
              class="w-6 h-6 flex justify-center items-center bg-red-600 rounded-full absolute -top-1 -right-1 text-white"
            >
              <i class="fa-solid fa-xmark"></i>
            </div>
          </div>
     `;
    cartContainer.appendChild(newItem);
  }
};

const displayTotalAmount = () => {
  document.getElementById("total_amount").innerText = totalAmount;
};
const removeCart = (removeBtn) => {
  const removeBtnParent = removeBtn.parentNode;
  const cartId = Number(removeBtnParent.querySelector('.cart_id').innerText) 
  // const removeBtnParentTitle =
  //   removeBtnParent.querySelector(".food_title").innerText;
  const itemPrice = Number(
    removeBtnParent.querySelector(".item_price").innerText
  );

  cardItems = cardItems.filter(
    (item) => item.id  !== cartId
  );
  totalAmount = 0;
  cardItems.forEach(
    (item) => (totalAmount = totalAmount + item.foodPriceNumber)
  );

  displayTotalAmount();
  displayCard(cardItems);
};

loadCategories();
loadRandomFoods();
