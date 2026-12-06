const gameboard = (() => {
  let board = [
    ["", "", ""],
    ["", "", ""],
    ["", "", ""]
  ]

  function putToken(token, row, column){
    if(board[row][column] === ""){
      board[row][column] = token
    }
  }

  return{putToken}
})()

console.log(gameboard.putToken("X", 0, 0))