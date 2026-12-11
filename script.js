const gameboard = (() => {
  let board = [
    ["", "", ""],
    ["", "", ""],
    ["", "", ""]
  ]
	let turn = 0
  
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
	
	function playGame(player, playerTwo, row, column){
		const maxTurn = 9

		function playTurn(){
			if (turn < maxTurn) {
				putToken(player.getToken(), row, column)
				if (check(player.getToken())) {
					player.won()
					if (player.getWin() > 2) {
						displayController.displayMessage(`Player: ${player.getName()} is in a winstreak of ${player.getWin()}.`)
						console.log(`Player: ${player.getName()} is in a winstreak of ${player.getWin()}.`)
						resetBoard()
					} else {
						displayController.displayMessage(`Player: ${player.getName()} won.`)
						console.log(`Player: ${player.getName()} won.`)
						console.log(player.getWin())
						resetBoard()
						playerTwo.resetWin()
					}
				}

				if (turn === maxTurn){
					displayController.displayMessage(`Game over! Draw!`)
					resetBoard()
					player.resetWin()
					playerTwo.resetWin()
				}
			}
		}

		function putToken(token, row, column){
			if(board[row][column] === ""){
				board[row][column] = token
				turn++
			}
		}
		playTurn()
	}

  function getBoard(){
    return board
  }

	function resetBoard(){
		displayController.resetBox()
		turn = 0
		board = [
			["", "", ""],
			["", "", ""],
			["", "", ""]
		]
	}

	const check = (() => {

		return function checkWinner(token){
			// console.log(`
			// Row: ${checkRow(token)} ;
			// Column: ${checkColumn(token)} ;
			// Diagonal: ${checkDiag(token)} ;
			// Anti-diagonal: ${checkAntiDiag(token)}`)
			return (checkRow(token) || checkColumn(token) || checkDiag(token) || checkAntiDiag(token))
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

	})()

  return{playGame, createPlayer, getBoard, resetBoard}
})()

const displayController = (() => {
	let xTurn = false
	const dialog = document.querySelector("dialog")
	const submitButton = document.querySelector("dialog > form > button")
	const boxes = document.querySelectorAll(".input-box")
	const text = document.querySelector(".outcome-text")
	const resetBtn = document.querySelector(".reset-btn")
	let player1;
	let player2;
	function openDialog() {
		dialog.showModal()
		closeDialog()
	}

	function closeDialog(){
		submitButton.addEventListener("click", (e) =>{
			e.preventDefault()
			dialog.close()
			player1 = document.querySelector("form > div > input[name='player1']").value
			player2 = document.querySelector("form > div > input[name='player2']").value
			player1 = gameboard.createPlayer(player1, "X")
			player2 = gameboard.createPlayer(player2, "O")
		})
	}

	(function setBox() {
		let boxCount = 0
		for (let row = 0; row < gameboard.getBoard().length; row++){
			for (let column = 0; column < gameboard.getBoard().length; column++){
				boxes[boxCount].column = column
				boxes[boxCount].row = row
				boxCount++
			}
		}

		for (box of boxes) {
			box.addEventListener("click", (e) => {
				if (xTurn) {
					displayToken(e.target, player1)
					gameboard.playGame(player1, player2, e.target.row, e.target.column)
					console.log(gameboard.getBoard())
				} else {
					displayToken(e.target, player2)
					gameboard.playGame(player2, player1, e.target.row, e.target.column)
					console.log(gameboard.getBoard())
				}
			})
		}
		resetGame()
	})()

	function resetGame(){
		resetBtn.addEventListener("click", () => {
			resetBox()
			gameboard.resetBoard()
			displayMessage("Game reset!")
			player1.resetWin()
			player2.resetWin()
			xTurn = false
		})
	}

	function displayToken(e, player){
		if (e.textContent) {
			displayMessage("Current token exists in this box. Retry.")
		} else {
			e.textContent = player.getToken()
			xTurn = !xTurn
		}
	}

	function resetBox(){
		for (box of boxes) {
			box.textContent = ""
		}
	}

	function displayMessage(message){
		text.textContent = message
	}

	function resetXTurn(){
		xTurn = false
	}

	return{openDialog, resetBox, displayMessage, resetXTurn}
})()

displayController.openDialog()