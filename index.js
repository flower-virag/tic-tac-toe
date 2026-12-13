const mezoElemek = document.getElementsByClassName("mezo")
const szoveg = document.querySelector("header p")
const ujJatek = document.querySelector("button")
 
let aktualisJatekos = "X"
let lepesekSzama = 0
 
for (let index = 0; index < mezoElemek.length; index++) {
    mezoElemek[index].addEventListener("click", kattintas)
}
 
function kattintas(event) {
    if (event.target.textContent == "") {
        if (lepesekSzama % 2 == 0) {
            event.target.textContent = "X"
            event.target.classList.add("x")
            aktualisJatekos = "O"
        } else {
            event.target.textContent = "O"
            event.target.classList.add("o")
            aktualisJatekos = "X"
        }

        lepesekSzama++
        szoveg.textContent = "Az " + aktualisJatekos + " játékos következik!"
    }
}
 
ujJatek.addEventListener("click", ujJatekKezdese)
 
function ujJatekKezdese() {
    for (let index = 0; index < mezoElemek.length; index++) {
        mezoElemek[index].textContent = ""
        mezoElemek[index].classList.remove("x", "o")
    }

    aktualisJatekos = "X"
    lepesekSzama = 0
    szoveg.textContent = "Az X játékos következik!"
}