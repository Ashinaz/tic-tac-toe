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

  return{putToken}
})()

console.log(gameboard.putToken("X", 0, 0))