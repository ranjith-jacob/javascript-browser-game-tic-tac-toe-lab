/*-------------------------------- Constants --------------------------------*/


const winningCombos = [ //Step 5
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];



/*---------------------------- Variables (state) ----------------------------*/
//Step 1

let board;
let turn;
let winner;
let tie;


/*------------------------ Cached Element References ------------------------*/

//const squareEls = document.querySelectorAll(".board");

const squareEls = document.querySelectorAll(".sqr");  
// console.log(squareEls);
const messageEl = document.querySelector("#message");
// console.log(messageEl);

const resetBtnEl = document.querySelector("#reset"); //Step 7b
//console.log(resetBtnEl);


/*-------------------------------- Functions --------------------------------*/

//Sets the game state & renders it to both players
//Step 3a
const init = () => { 
    console.log("init function working"); //Step 3b
    board = ["", "", "",
    "", "", "",
    "", "", "",];
    turn = "X";
    winner = false;
    tie = false;
    render (); //Steps 3c to 3g
}

// init (); [Placing this fn here causes "Uncaught ReferenceError: Cannot access 'render' before initialization
//     at init (app.js:47:5)
//     at app.js:50:1"]"

const render = () => {
  updateBoard ();
  updateMessage(); //Step 4f
} //Step 4a

//const updateBoard = board.forEach((boardSquare, index/*third value not needed, just first two, Step 4b*/) => {
const updateBoard = () => {
  board.forEach((boardSquare, index) => {
  //console.log("idx of sqel",squareEls[index]);
  if (board[index] === "X") {
    squareEls[index].textContent = "X";
  } else if (board[index] === "O") {
    squareEls[index].textContent = "O";
  } else {squareEls[index].textContent = ""}; //Step 4c
})}

const updateMessage = () => {
  if (winner === false && tie === false) {
    //console.log(turn); //Wrong line of code here
    messageEl.textContent = turn;
  } else if (winner === false && tie === true) {
    //console.log("Here's a tie!");
    messageEl.textContent = "Here's a tie!";
  } else {
    //console.log("Congrats, find yourself a prize!"); 
    messageEl.textContent = "Congrats, find yourself a prize!"; //Step 4e
  }
};

// //! handleClick is not working as expected
// //! not giving log result for line 115
// const handleClick = (event) => { //Step 6a
//   // squareEls.forEach((squareEl) => {
//   //   squareEl.addEventListener("click", handleClick()); //Step 6b opt. 1
//     const squareIndex = event.target.id; //Step 6c, targets square ids
//     console.log("squareIndex", squareIndex); //!Troubleshooting step 6.1c
//       if (board[squareIndex] === "X" || board[squareIndex] === "O") {
//         return;
//       } 
//       if (winner === true) {
//         return; //Step 6d
//       }
//     }
//   )}


const handleClick = (event) => {
   const squareIndex = Number(event.target.id);
  if (board[squareIndex] === 'X' || board[squareIndex] === 'O' || winner) {
    return;
  }
  placePiece(squareIndex);
  checkForWinner();
  checkForTie();
  switchPlayerTurn(); //Step 6.4d
  render();
}

  // placePiece (squareIndex); //Step 6.1c
  // checkForWinner();
  // checkForTie(); //Step 6.3d ongoing; completed; this is redundant so commented out to avoid an error


const placePiece = (index) => {
  board[index] = turn; //Step 6.1a
  console.log("boardLog", board); //Step 6.1b
}

const checkForWinner = () => { //Step 6.2a
  winningCombos.forEach((combo, index) => {
    //if ((board[index] !== "") && (board[index] === board[index + 1]) && (board[index] === board[index + 2])) {
    if ((board[combo[0]] !== "") && (board[combo[0]] === board[combo[1]]) && (board[combo[0]] === board[combo[2]])) { //! fixed win condition
    console.log("checkForWin")
      return winner = true; //Step 6.2b
  }
  })
}

const checkForTie = () => { //Step 6.3a
  if (winner === true) { //! Step 6.3a modified: changing to assign from "===""; didn't work, ongoing; reverted to ===;
    return; //Step 6.3 b
  }
  if (board.includes("")) { 
    tie = false;
  } else {
    tie = true;
  }
  //console.log("Is it a draw?", tie); //Step 6.3c
}

const switchPlayerTurn = () => { //Step 6.4a
  if (winner === true) {
    return; //Step 6.4b
  } else if (winner === false) { //Step 6.4c
      if (turn === "X") {
        return turn = "O";
      } else {
        return turn = "X";
      }
  }
  console.log(turn);
}

init (); //Step 3b; set in global scope (init is being called/invoked)
// line above was placed below all code because browser showed an error, refer above



/*----------------------------- Event Listeners -----------------------------*/

squareEls.forEach((squareEl) => { // Shifted to event listeners section
    squareEl.addEventListener("click", handleClick); //Step 6b opt. 1 // When to use "handleClick()" and just "handleClick"?
})

resetBtnEl.addEventListener("click", init); //Step 7c

// squareEls.forEach(squareEl => {
//   squareEl.addEventListener('click', handleClick);
// });


//1) Define the required variables used to track the state of the game.

//2) Store cached element references.

//3) Upon loading, the game state should be initialized, and a function should 
//   be called to render this game state.

//4) The state of the game should be rendered to the user.

//5) Define the required constants.

//6) Handle a player clicking a square with a `handleClick` function.

//7) Create Reset functionality.

//Coding an event-driven program generally requires setting up the application when it loads (steps 1 - 5) and waiting for the user to interact with the app (steps 6 & 7).