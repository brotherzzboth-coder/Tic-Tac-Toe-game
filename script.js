

let audioTurn = new Audio("turn.mp3")
let clicksound = new Audio("clicksound.mp3")
let music = new Audio("clicksound.mp3")
let gameover = new Audio("gameover.mp3")
let turn = "X"
let isgameover = false

const changeTurn = () => {
    return turn === "X" ? "0" : "X";
}



// Check for a win-->
const checkWin = () => {
    const boxtext = document.querySelectorAll(".boxtext")

    let win = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 8],
    ];
    win.forEach(e => {
        if ((boxtext[e[0]].innerText === boxtext[e[1]].innerText) && (boxtext[e[2]].innerText === boxtext[e[1]].innerText) && (boxtext[e[1]].innerText !== "")) {
            document.querySelector(".turn").innerText = boxtext[e[1]].innerText + " Won";
            isgameover = true;
            document.querySelector(".imgbox").getElementsByTagName("img")[0].style.width = "200px";
            gameover.play();
        }
    });
}

// Game Logic
let boxes = document.getElementsByClassName("box");
Array.from(boxes).forEach(element => {
    let boxtext = element.querySelector(".boxtext")
    element.addEventListener("click", () => {
        if (boxtext.innerText === '') {
            boxtext.innerText = turn;
            turn = changeTurn();
            audioTurn.play();
            checkWin()
            if (!isgameover) {
                document.querySelector(".turn").innerText = "Turn for  " + turn;
            }
        }
    });

})

let reset = document.getElementById("reset")
reset.addEventListener("click", () => {
    let boxtext = document.querySelectorAll(".boxtext");
    Array.from(boxtext).forEach(element => {
        element.innerText = "";
    });
    turn = "X"

    isgameover = false;
    document.querySelector(".turn").innerText = "Turn for  " + turn;
    document.querySelector(".imgbox").getElementsByTagName("img")[0].style.width = "0px"
})

