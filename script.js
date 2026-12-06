const gameboard = (() => {
  let board = [
    ["", "", ""],
    ["", "", ""],
    ["", "", ""]
  ]

  function putToken(token, row, column){
    if(board[row][column] === ""){
      board[row][column] = token
      return board
    }else {
      return `Your token ${token} has already the opposite token inside row ${row} column ${column}`
    }
  }

  function getBoard(){
    return board
  }

  return{putToken, getBoard}
})()

console.log(gameboard.putToken("X", 0, 0))
console.log(gameboard.getBoard())