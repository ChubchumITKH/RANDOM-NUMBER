
const boxRandom = document.querySelector(".box-random");
const btnClick = document.querySelector(".btn");

function ramdomNumber() {

    const random = Math.floor(Math.random() * 100) + 1;
    boxRandom.textContent = random;
    boxRandom.classList.add("scale-125");
    setTimeout(() => {
        boxRandom.classList.remove("scale-125");
    }, 200)
}

btnClick.addEventListener("click", ramdomNumber);