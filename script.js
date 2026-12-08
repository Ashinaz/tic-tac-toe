const gameboard = (() => {
  let board = [
    ["X", "", ""],
    ["", "X", ""],
    ["", "", "X"]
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

  function checkColumn(token){
    let tokenCount = 0
    for (let column = 0; column < board.length; column++){
      for (let row = 0; row < board.length; row++){
        if(board[row][column] === token){
          tokenCount++
        }
      }
      if (tokenCount === 3){
        return true
      } else {
        tokenCount = 0
        if (column === board.length -1){
          return false
        }
      }
    }
  }

  function checkDiag(token){
    let tokenCount = 0
    for (let i = 0; i < board.length; i++){
      if (board[i][i] === token){
        tokenCount++
      }
    }
    if (tokenCount === 3){
      return true
    } else {
      tokenCount = 0
      if (i === board.length - 1){
        return false
      }
    }
  }

  function checkAntiDiag(token){
    let tokenCount = 0
    let j = 0
    for (i = board.length - 1 ; i >= 0; i--){
      if (board[i][j] === token){
        tokenCount++
      }
      j++
    }
    return checkTokenCount(tokenCount, i, -1)
  }

  function checkTokenCount(tokenCount, loopCount, maxCount){
    if (tokenCount === 3){
      return true
    } else {
      if (loopCount === maxCount){
        return false
      }
      tokenCount = 0
    }
  }

  return{putToken, getBoard, checkRow, checkColumn, checkDiag, checkAntiDiag}
})()

console.log(gameboard.getBoard())
console.log(gameboard.checkRow("X"))
console.log(gameboard.checkColumn("X"))
console.log(gameboard.checkDiag("X"))
console.log(gameboard.checkAntiDiag("X"))