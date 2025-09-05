document.addEventListener('DOMContentLoaded', () => {
    const mainMenu = document.getElementById('main-menu');
    const settingsMenu = document.getElementById('settings-menu');
    const gameView = document.getElementById('game-view');
    const gameArea = document.getElementById('game-area');
    const startGameButton = document.getElementById('start-game');
    const backToMainMenuButton = document.getElementById('back-to-main-menu');
    const settingsButton = document.getElementById('settings-button');
    const backToMenuButton = document.getElementById('back-to-menu');
    const boxCountInput = document.getElementById('box-count');
    const timeRemainingSpan = document.getElementById('time-remaining');
    const tapToHitCheckbox = document.getElementById('tap-to-hit');

    let boxes = [];
    let timer;
    let timeRemaining = 60;

    function getRandomColor() {
        const letters = '0123456789ABCDEF';
        let color = '#';
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    }

    function createBox() {
        const box = document.createElement('div');
        box.className = 'box';
        box.style.backgroundColor = getRandomColor();
        box.style.top = `${Math.random() * (gameArea.clientHeight - 50)}px`;
        box.style.left = `${Math.random() * (gameArea.clientWidth - 50)}px`;

        box.addEventListener('click', () => {
            gameArea.removeChild(box);
            boxes = boxes.filter(b => b !== box);
            checkWin();
        });

        return box;
    }

    function startGame() {
        mainMenu.style.display = 'none';
        settingsMenu.style.display = 'none';
        gameView.style.display = 'flex';

        timeRemaining = 60;
        timeRemainingSpan.textContent = timeRemaining;
        boxes = [];
        gameArea.innerHTML = '';

        const boxCount = parseInt(boxCountInput.value);
        for (let i = 0; i < boxCount; i++) {
            const box = createBox();
            boxes.push(box);
            gameArea.appendChild(box);
        }

        timer = setInterval(() => {
            timeRemaining -= 1;
            timeRemainingSpan.textContent = timeRemaining;
            if (timeRemaining <= 0) {
                clearInterval(timer);
                alert('Game Over');
                backToMainMenu();
            }
        }, 1000);
    }

    function checkWin() {
        if (boxes.length === 0) {
            clearInterval(timer);
            alert('You Win!');
            backToMainMenu();
        }
    }

    function backToMainMenu() {
        mainMenu.style.display = 'flex';
        gameView.style.display = 'none';
        settingsMenu.style.display = 'none';
        clearInterval(timer);
    }

    startGameButton.addEventListener('click', startGame);
    backToMainMenuButton.addEventListener('click', backToMainMenu);
    settingsButton.addEventListener('click', () => {
        mainMenu.style.display = 'none';
        settingsMenu.style.display = 'flex';
    });
    backToMenuButton.addEventListener('click', () => {
        settingsMenu.style.display = 'none';
        mainMenu.style.display = 'flex';
    });
});
