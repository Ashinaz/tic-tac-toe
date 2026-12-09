const gameboard = (() => {
  let board = [
    ["", "", ""],
    ["", "", ""],
    ["", "", ""]
  ]

	function createPlayer(name, token){
		let win = 0
		name = name.toUpperCase()
		token = token.toUpperCase()

		function won(){
			win++
		}

		function resetWin(){
			win = 0
		}

		function getName(){
			return name
		}

		function getToken(){
			return token
		}

		function getWin(){
			return win
		}

		return {won, resetWin, getName, getToken, getWin}
	}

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
    console.log(`
      Row: ${checkRow(token)} ; 
      Column: ${checkColumn(token)} ; 
      Diagonal: ${checkDiag(token)} ; 
      Anti-diagonal: ${checkAntiDiag(token)}
      `)
    return checkRow(token) || checkColumn(token) || checkDiag(token) || checkAntiDiag(token) 
  }

  function checkRow(token){
    let tokenCount = 0
    for(let column = 0; column < board.length; column++){
      for(let row = 0; row < board[column].length; row++){
        if(board[column][row] === token) {
          tokenCount++
        }
      }

      if (tokenCount === 3){
        return true
      }else{
        if (column === board.length - 1) {
          return false
        }
        tokenCount = 0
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
        if (column === board.length -1){
          return false
        }
        tokenCount = 0
      }
    }
  }

  function checkDiag(token){
    let tokenCount = 0
    for (i = 0; i < board.length; i++){
      if (board[i][i] === token){
        tokenCount++
      }
    }
    return checkTokenCount(tokenCount, i, board.length - 1)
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

  return{putToken, getBoard, checkWinner}
})()

console.log(gameboard.getBoard())
console.log(gameboard.checkWinner("X"))