const mezoElemek = document.getElementsByClassName("mezo")
const szoveg = document.querySelector("header p")
const ujJatek = document.querySelector("button")

let aktualisJatekos = "X"
let lepesekSzama = 0

for (let index = 0; index < 9; index++) {
    mezoElemek[index].addEventListener("click", kattintas)
}

function kattintas(event) {
    if(event.target.textContent == ""){
        if (lepesekSzama % 2 == 0) {
            event.target.textContent = "X"
        } else {
            event.target.textContent = "O"
        }
        lepesekSzama++
    }
}

