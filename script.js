var buttons = document.querySelectorAll("button")
var winner_scores = [0,0]
for (let i = 0; i < buttons.length; i++) {
   buttons[i].addEventListener("click",playgame)   
}
function playgame (e) {
    var player_selection = e.target.innerText
    var computerSelection = Math.random()
            if (computerSelection < .34){
                computerSelection = 'Rock';
            } else if (computerSelection <= .67){
                computerSelection = 'Paper';
            } else {
                computerSelection = 'Scissors';
            }
            var result = checkwinner(player_selection,computerSelection)
            if (result==="Player") {
                result += ' wins!';
                winner_scores [0]++
                if (result === 'Draw'){
                    result += '. It\'s a tie!'
                }    
            }
            if (result==="computer") {
                result += ' wins!';
                winner_scores [1]++
                   

            }
            document.getElementById("label1").innerHTML='Player: [ ' + winner_scores[0]+ ' ] Computer: [ ' + winner_scores[1] + ' ]';
document.getElementById("label2").innerHTML='Player: <strong>' + player_selection + '</strong> Computer: <strong>' + computerSelection + '</strong><br>';
document.getElementById("label3").innerHTML=result
}
function checkwinner(player, computer){
    if (player === computer){
        return 'Draw';
    }


    if (player === 'Rock'){
        if(computer === 'Paper'){
            return 'Computer';
        } else {
            return 'Player';
        }
    }


    if (player === 'Paper'){
        if (computer === 'Scissors'){
            return 'Computer';
        } else {
            return 'Player';
        }
    }


    if (player === 'Scissors'){
        if (computer === 'Rock'){
            return 'Computer';
        } else {
            return 'Player';
        }
    }
}
