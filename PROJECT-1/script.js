let food = document.getElementById("food")
let food1 = document.getElementById("food1")
let food2 = document.getElementById("food2")
let food3 = document.getElementById("food3")
let food4 = document.getElementById("food4")


food1.addEventListener("click" , () => {
   food.style.backgroundImage = "url('/image\ 2.webp')" ;   
});
food2.addEventListener("click", () =>{
    food.style.backgroundImage = "url('/image1.jpg')" ;
});
food3.addEventListener("click",() => {
    food.style.backgroundImage = "url('/image\ 3.webp')"
})

food4.addEventListener("click", () => {
    food.style.backgroundImage = "url('/image\ 4.webp')"
})