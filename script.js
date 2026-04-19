let tg = window.Telegram.WebApp;
tg.expand()
let btn = document.querySelector("click")

btn.onclick = () => {
    alert("нажатие")
    if (tg.MainButton. isVisble){
        tg.MainButton.hide()
    } else {
        tg.MainButton.setText("Вы нажали на кнопку и выбрали цветочек!")
        tg.MainButton.show()
    }
}