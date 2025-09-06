/*  ---------------------------
Name: Trisha Ganeshratnam
Student ID: 
Date Created: Feb. 17, 2025

Description: 
This is the JS file containing all the JS required for my Javascript Game Assignment. This is essentially all the moving parts for my assignment.
Documentation format is taken from JSDoc (https://jsdoc.app/about-getting-started). 
--------------------------- */ 
window.addEventListener("load", function() {

    // initializing variables 
    let playerName; 
    let diceChoice;
    let tableColour; 

    let introPage = document.getElementById("intro");
    let instructionsPage = document.getElementById("instructions");
    let surveyPage = document.getElementById("infoCollect");
    let gamePage = document.getElementById("gameContent");
    let gameOverPage = document.getElementById("gameOver");

    let table = document.getElementById("content");

    let startButton = document.getElementById("startButton");
    let instructionButton = document.getElementById("howToButton");
    let submitButton = document.getElementById("submit");
    let resetButton = document.getElementById("reset");
    let backSurvButton = document.getElementById("backSurv");
    let playAgainButton = document.getElementById('playAgain');
    let menuButton = document.getElementById('home');
    let returnInstructButton = document.getElementById('returnInstructButton');
    let hitButton = document.getElementById('hitButton');
    let standButton = document.getElementById('standButton');

    let dice1; 
    let dice2; 
    let dice3; 
    let dice4; 
    let dice5; 
    let dice6;
    let diceArray = [];

    let playerNameDisp = document.getElementById("playerName");
    let playerWinsDisp = document.getElementById("playerWins");
    let playerScoreDisp = document.getElementById("playerScore");
    let playerPointsDisp = document.getElementById("playerPoints");

    let opponentWinsDisp = document.getElementById("opponentWins");
    let opponentScoreDisp = document.getElementById("opponentScore")
    let opponentsPointsDisp = document.getElementById("opponentPoints");

    let playerDice = document.getElementById("playerDice");
    let opponentDice = document.getElementById("opponentDice");

    let playerWins = 0;
    let opponentWins = 0;
    let playerPoints = 0;
    let opponentPoints = 0;
    let playerScore = 0;
    let opponentScore = 0;

    let operatorButtons = document.getElementById("operations");

    let winLose = document.getElementById("winLose");
    let gameOverMessage = document.getElementById("gameOverMessage");
    let gameOverSubtitle = document.getElementById("subtitle");

    let winsNeeded;

    // defining event listeners (buttons, for the most part). 

    
    /**
    * Allows the start button to call displaysurv onclick. 
    */
    startButton.addEventListener("click", displaysurv);

    /**
    * Allows the instructions button to call showInstructions onclick. 
    */
    instructionButton.addEventListener("click", showInstructions);

    /**
    * Allows the go back button (from instructions) to call returnIntro('instructions') onclick. Had to use an anonymous functions since you can't call with parameters here. 
    */
    returnInstructButton.addEventListener("click", function(){
        returnIntro('instructions');
    });

    /**
    * Allows the survey submit button to submit entries onclick. 
    */
    submitButton.addEventListener("click", surveySubmit);

    /**
    * Allows the survey reset button to reset entires onclick. 
    */
    resetButton.addEventListener("click", clearFields);

    /**
    * Allows the player to go back to the menu by clicking the survey "go back" button. Uses anonymous function to call returnIntro() with the param.  
    */
    backSurvButton.addEventListener("click", function() {
        returnIntro('survey');
    });

    /**
    * Calls the nameErrorHandler function whenever the player inputs anything into the nameInput
    */
    document.getElementById("nameInput").addEventListener("input", nameErrorHandler);  

    /**
    * Calls the stand function whenever the player clicks the stand button.
    */
    standButton.addEventListener("click", stand); 

    /**
    * Calls the hit function whenever the player clicks the hit button. Anonymous function to pass the param. of "player". 
    */
    hitButton.addEventListener("click", function() {  // calls hit with player param.
        hit('player'); 
    }); 

    /**
    * Calls the customize function whenever the player changes the tableColour selection. This allows for them to see how it looks firsthand. 
    */
    document.getElementById("tableColours").addEventListener("input", customize);
    
    /**
    * Calls the returnIntro function when the menu button is clicked on the endpage. Uses an anonymous function so that it can pass the paramater "end".
    */
    menuButton.addEventListener("click", function() {
        returnIntro('end');
    });

    /**
    * Calls the gameSetup function when the play again button is clicked on the endpage. Uses an anonymous function so that it can remove the gameOver page, and reset the game so points and score are 0. 
    */

    playAgainButton.addEventListener("click", function() {
        gameOverPage.style.display = "none";
        gameSetup();
    });



    // FUNCTION DEFINITIONS

    /**
    * Called when the instructions button is clicked. Opens the instructions page.
    * @constructor
    */

    function showInstructions() {
        introPage.style.display = 'none';
        instructionsPage.style.display = 'flex';
    }

    /**
    * Called when the start button is clicked. Opens the survey page.
    * @constructor
    */

    function displaysurv() { // displays the survey upon clicking the start button
        introPage.style.display = "none";
        surveyPage.style.display = "flex";
    }
    
    /**
    * Called when the submit button is clicked on the survey page. Submits survey information, and saves it for later reference. Then, calles the customize function.
    * @constructor
    */

    function surveySubmit() { // submits the survey information and saves it for future reference
    
        playerName = document.getElementById("nameInput").value.trim();

        if (playerName == '') {
            document.getElementById("nameInput").placeholder = 'Please enter a name!'; 
            document.getElementById("nameInput").style.backgroundColor = '#bf6574';
            return;
        }
        tableColour = document.getElementById("tableColours").value;
        diceChoice = document.getElementById("diceSelector").value;
        winsNeeded = Number(document.getElementById("lengthSelector").value);
        playerWins = 0; 
        opponentWins = 0;
        customize('submit');

        surveyPage.style.display = "none";
    }

    /**
    * Called when the reset button is clicked on the survey page. Resets all entered information to its default. 
    * @constructor
    */
    
    function clearFields() { // clears the input fields of the survey. 
        document.getElementById("nameInput").value = '';
        document.getElementById("tableColours").selectedIndex = 0;
        document.getElementById("diceSelector").selectedIndex = 0;
        document.getElementById("lengthSelector").selectedIndex = 0;

        table.style.backgroundColor = '#53795b';
        document.getElementById("nameInput").placeholder = 'Enter your Name!'; 
        document.getElementById("nameInput").style.backgroundColor = '#ffeadb91';
    }

    /**
    * Given the original page, this function allows us to go back to display the intro page. 
    * @constructor
    * @param {string} origin - Where we are returning to the intro page from. 
    */

    function returnIntro(origin) { 
        clearFields();
        if (origin == 'survey') {
            surveyPage.style.display = "none";
        } else if (origin == "end") {
            gameOverPage.style.display = "none";
        } else if (origin == 'instructions') {
            instructionsPage.style.display = "none";
        }

        introPage.style.display = "flex";
    }

    /**
    * Applies the desired customizations. 
    * @constructor
    * @param {string} intention - Defines the reason why the function is called. If the intention defined as submit, it will call the gameSetup function. 
    */
    
    function customize(intention) { // applies customization changes
        tableColour = document.getElementById("tableColours").value;
        diceChoice = document.getElementById("diceSelector").value;

        // PREDEFINED COLOURS 
    
        if (tableColour == "Red") { 
            table.style.backgroundColor = '#c06e6e';
    
        } else if (tableColour == "Pink") {
            table.style.backgroundColor = '#cf99a5';
    
        } else if (tableColour == "Lilac") {
            table.style.backgroundColor = '#a090b7';

        } else if (tableColour == "Taupe") {
            table.style.backgroundColor = '#a8a394';

        } else if (tableColour == "Default") {
            table.style.backgroundColor = '#53795b';

        } else if (tableColour == "Blue") {
            table.style.backgroundColor = '#8696af';

        }

        // DICE CHANGE SECTION

        if (diceChoice == "Default") {
            dice1 = "media/images/hddice/1_dot.png";
            dice2 = "media/images/hddice/2_dots.png";
            dice3 = "media/images/hddice/3_dots.png";
            dice4 = "media/images/hddice/4_dots.png";
            dice5 = "media/images/hddice/5_dots.png";
            dice6 = "media/images/hddice/6_dots.png";

        } else if (diceChoice == "Red") {
            dice1 = "media/images/Dice/diceRed1.png";
            dice2 = "media/images/Dice/diceRed2.png";
            dice3 = "media/images/Dice/diceRed3.png";
            dice4 = "media/images/Dice/diceRed4.png";
            dice5 = "media/images/Dice/diceRed5.png";
            dice6 = "media/images/Dice/diceRed6.png";

        } else if (diceChoice == "Green") {
            dice1 = "media/images/Dice/diceGreen1.png";
            dice2 = "media/images/Dice/diceGreen2.png";
            dice3 = "media/images/Dice/diceGreen3.png";
            dice4 = "media/images/Dice/diceGreen4.png";
            dice5 = "media/images/Dice/diceGreen5.png";
            dice6 = "media/images/Dice/diceGreen6.png";

        } else if (diceChoice == "Purple") {
            dice1 = "media/images/Dice/diceMagenta1.png";
            dice2 = "media/images/Dice/diceMagenta2.png";
            dice3 = "media/images/Dice/diceMagenta3.png";
            dice4 = "media/images/Dice/diceMagenta4.png";
            dice5 = "media/images/Dice/diceMagenta5.png";
            dice6 = "media/images/Dice/diceMagenta6.png";
        }

        diceArray = [dice1, dice2, dice3, dice4, dice5, dice6];
        playerDice.src = diceArray[0];
        opponentDice.src = diceArray[0];

        if (intention == 'submit') {
            gameSetup();
        }
    }

    /**
    * Sets the game up to be played by displaying player/opponent stats, and enabiling buttons.
    * @constructor
    */

    function gameSetup() {
        gamePage.style.display = "flex";
        winLose.style.display = 'none';
        operatorButtons.style.display = 'flex';

        playerPoints = 0;
        opponentPoints = 0;
        playerNameDisp.innerHTML = 'PLAYER: ' + playerName;
        playerWinsDisp.innerHTML = 'Wins: ' + playerWins;
        playerPointsDisp.innerHTML = 'Points: ' + playerPoints;
        playerScoreDisp.innerHTML = "Score: " + playerScore;

        opponentWinsDisp.innerHTML = 'Wins: ' + opponentWins;
        opponentsPointsDisp.innerHTML = 'Points: ' + opponentPoints;
        opponentScoreDisp.innerHTML = "Score: " + opponentScore;

        hitButton.disabled = false;
        standButton.disabled = false;
    }

    /**
    * Prevents any empty inputs to be inputted from the player. This includes just spaces. 
    * @constructor
    */
    function nameErrorHandler() { // prevents empty inputs
        playerName = document.getElementById("nameInput").value.trim();
        if (playerName == '') {
            document.getElementById("nameInput").placeholder = 'Please enter a name!'; 
            document.getElementById("nameInput").style.backgroundColor = '#bf6574';
        } else {
            document.getElementById("nameInput").style.backgroundColor = '#ffeadb91';
        }
    }

    /**
    * Represents either side performing the hitting action. 
    * @constructor
    * @param {string} target - Dictates which player is hitting, and performs operations / calls functions accordingly. 
    */

    function hit(target) { 
        hitButton.disabled = true;
        standButton.disabled = true;

        let changesElapsed = 0;
    
        var interval = setInterval(function() { 
            if (changesElapsed < 5) { 
                changesElapsed++;
                randomDice(target);
            } else {
                clearInterval(interval);
                let point = Math.floor(Math.random() * 6) + 1;
                updatePoints(point, target);

                if (target != 'player') {   
                    if (playerPoints >= opponentPoints && 17 > opponentPoints) { // blackjack stand on 17 rule. i dont really get it personally but for integrity's sake ive left it here
                        setTimeout(function() { 
                            hit('opponent'); 
                        }, 700); // using anonymous functions to call the function with parameter
                    } else {  
                        if (opponentPoints > 21 || opponentPoints < playerPoints) {
                            roundEndHandler('playerWin');
                        } else if (opponentPoints > playerPoints) {
                            roundEndHandler('opponentWin');
                        } else if (opponentPoints == playerPoints) {
                            roundEndHandler('draw');
                        } 
                    }
                }
            }
        }, 100);
    }

    /**
    * Updates the desired player's points, depending on their dice roll. 
    * @constructor
    * @param {Number} newPoints - Represents how many points must be added to the score. 
    * @param {string} target - Represents the desired recipient of the points. 
    */

    function updatePoints(newPoints, target) { // update the points of either side
        if (target == 'player') {
            playerPoints += newPoints;
            playerPointsDisp.innerHTML = 'Points: ' + playerPoints;
            playerDice.src = diceArray[newPoints - 1];

            if (playerPoints == 21) {
                roundEndHandler('playerWin');
            } else if (playerPoints > 21) {
                roundEndHandler('opponentWin');
            } else {
                hitButton.disabled = false;
                standButton.disabled = false;
            }

         } else {
            opponentDice.src = diceArray[newPoints - 1];
            opponentPoints += newPoints;
            opponentsPointsDisp.innerHTML = 'Points: ' + opponentPoints;
        }
    }

    /**
    * Allows the player to stand. Removes their buttons, and hits for the opponent. 
    * @constructor
    */


    function stand() { // performed upon stand button is hit
        operatorButtons.style.display = 'none';
        hit('opponent');
    }

    /**
    * Randomly flips through dice images to the give a "roll" effect. 
    * @constructor
    * @param {string} target - Dictates whose dice should be animated (depends on who is rolling).     
    */

    function randomDice(target) {
        nextImg = Math.floor(Math.random() * 5);
    

        if (target == 'player') {
            while (playerDice.src == diceArray[nextImg]) {
                nextImg = Math.floor(Math.random() * 5);
            }

            playerDice.src = diceArray[nextImg + 1];

        } else {
            while (opponentDice.src == diceArray[nextImg]) {
                nextImg = Math.floor(Math.random() * 5);
            }
    
            opponentDice.src = diceArray[nextImg + 1];
        }
    }

    /**
    * Called when a round ends. Handles score changing, round end messages, and will call function to end game if needed.
    * @constructor
    * @param {string} status - Describes how the round ended.     
    */

    function roundEndHandler(status) {
        hitButton.disabled = true;
        standButton.disabled = true;
        winLose.style.display = 'flex';
        if (status == 'playerWin') {
            playerScore++;
            winLose.innerHTML = playerName.toUpperCase() + ' WON THE ROUND!';
        } else if (status == 'opponentWin') {
            opponentScore++;
            winLose.innerHTML = 'DEALER WON THE ROUND!';
        } else if (status == 'draw') {
            winLose.innerHTML = 'DRAW!';
        }

        if (playerScore == winsNeeded) {
            setTimeout(function() { 
                gameEndHandler('player'); 
            }, 3500); // using anonymous functions to call the function with parameter
        } else if (opponentScore == winsNeeded) {
            setTimeout(function() { 
                gameEndHandler('opponent'); 
            }, 3500); 
        } else {
            setTimeout(gameSetup, 3500);
        }
    }

    
    /**
    * Called when the game ends. Handles the game end message, and allows players to either continue playing, or return to the title screen (a clean wipe of the game).
    * @constructor
    * @param {string} winner - Describes who won the game.     
    */

    function gameEndHandler(winner) {
        playerScore = 0;
        opponentScore = 0;
        gamePage.style.display = "none";
        gameOverPage.style.display = "flex";

        if (winner == 'player') {
            gameOverMessage.innerHTML = playerName.toUpperCase() + " WON THE GAME!";
            gameOverSubtitle.innerHTML = 'Congratuations!';
            playerWins++;
    
        } else if (winner == 'opponent') {
            gameOverMessage.innerHTML = "THE CPU WON THE GAME!";
            gameOverSubtitle.innerHTML = 'Better luck next time.. ';
            opponentWins++;
        } 
    }


});