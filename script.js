let digits = document.getElementById('digits');
let board = document.getElementById('board')
let numberSelected = null;
let tileSelected = null;
let error = 0;

const unsolvedArray = [];

const solvedArray = [];

// when window loads 
window.onload = function(){
    setGame();
};

async function setGame() {
    try{
        const response = await fetch('https://sugoku.onrender.com/board?difficulty=easy');
        const data = await response.json();
        for(let i = 0 ; i < data.board.length; i++){
            let row =[];
            for(let j = 0 ; j < data.board[0].length; j++){
                let cellValue = data.board[i][j];

                if(cellValue == 0){
                    row.push(".");
                }
                else{
                    row.push(cellValue.toString());
                }
            }
            unsolvedArray.push(row);
        }
        const solveResponse = await fetch('https://sugoku.onrender.com/solve',{
            method : 'POST',
            body : new URLSearchParams({board : JSON.stringify(data.board)})

        })

        const solveData = await solveResponse.json();

            for(let i = 0 ; i < solveData.solution.length; i++){
            let row =[];
            for(let j = 0 ; j < solveData.solution[0].length; j++){
                let cellValue = solveData.solution[i][j];
unsolvedArray
                    row.push(cellValue.toString());
                
            }
            solvedArray.push(row);
        }

        for(let i = 1 ; i <= 9 ; i++){
            let number = document.createElement("div");
            number.id = i;
            number.innerText = i;
            number.addEventListener('click' , selectNumber);
            number.classList.add("number");
            digits.appendChild(number)

    }

    for(let i = 0 ; i < 9 ;i++){
        for(let j = 0 ; j < 9 ; j++){
            let tile = document.createElement('div');
            tile.id = i.toString() + "-" + j.toString();

            if(unsolvedArray[i][j] != '.'){
                tile.innerText = unsolvedArray[i][j];
                tile.classList.add('tile-start');
            }

            if(i == 2 || i == 5){
                tile.classList.add('horizontal-line');
            }
            if(j == 2 || j == 5){
                tile.classList.add('vertical-line')
            }

            tile.addEventListener('click' , selectTile);
            tile.classList.add("tile");
            board.append(tile);
        }


    }
    }
    catch(error){
        console.log(error);
    }
    

}

function selectNumber (){
    if(numberSelected != null){
        numberSelected.classList.remove("number-selected");
    }

    numberSelected = this;
    numberSelected.classList.add("number-selected")
}


function selectTile(){
    if(numberSelected){
     if(this.innerText != ""){
        return;
     }
     let coords = this.id.split("-");
     let r = coords[0];
     let c = coords[1];

     if(solvedArray[r][c] == numberSelected.id ){
         this.innerText = numberSelected.id;

     }
     else{
        error++;
        document.getElementById("error").innerText = error;
     }
    }

}