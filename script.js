const gameboard = (() => {
  let board = [
    ["X", "", ""],
    ["X", "", ""],
    ["X", "", ""]
  ]

  function putToken(token, row, column){
    if(board[row][column] === ""){
      board[row][column] = token
      return board
    }else {
      return `There is already a current token inside row: ${row} ; column: ${column}`
    }
  }

  function getBoard(){
    return board
  }

  function checkWinner(token){
  }

  function checkRow(token){
    let tokenCount = 0
    for(let i = 0; i < board.length; i++){
      for(let j = 0; j < board[i].length; j++){
        if(board[i][j] === token) {
          tokenCount++
        }
      }

      if (tokenCount === 3){
        return true
      }else{
        tokenCount = 0
        if (i === board.length - 1) {
          return false
        }
      }

    }
  }

  function checkColumn(){
    for (let i = 0; i < board.length; i++){
      for(let j = 0; i < board[i].length; j++){
        
      }
    }
  }

  return{putToken, getBoard, checkRow, checkColumn}
})()

console.log(gameboard.putToken("X", 0, 0))
console.log(gameboard.putToken("X", 0, 0))
console.log(gameboard.getBoard())
console.log(gameboard.checkRow("X"))
console.log(gameboard.checkColumn("X"))