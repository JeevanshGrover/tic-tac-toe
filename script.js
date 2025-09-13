let cell = document.querySelectorAll(".cell")
let reset = document.querySelector(".reset")
let result = document.querySelector("h2")

let turn = true;
let playGame = true;

const winPatterns = [
    [0,1,2],
    [0,4,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
]

cell.forEach((cell) => {
    cell.addEventListener("click", () => {
        // console.log("box clicked")
        if(playGame){
            if(cell.innerText.trim() !== "")return 
        
            if(turn){
                turn = false;
                cell.innerText = "O";
            } else{
                turn = true;
                cell.innerText = "X"
            }
            checkWinner();
        }
    })
})

const checkWinner = () => {
    for(pattern of winPatterns){
        let pos1Val = cell[pattern[0]].innerText
        let pos2Val = cell[pattern[1]].innerText
        let pos3Val = cell[pattern[2]].innerText

        if(pos1Val && pos2Val && pos3Val){
            if(pos1Val === pos2Val && pos3Val === pos2Val){
                result.innerText = "winner";
                playGame = false
            }
        }
    }
}


reset.addEventListener("click", () => {
    cell.forEach((cell) => {
        cell.innerText = "";
    })
    turn = true;
    playGame = true;
    result.innerText = "";
})