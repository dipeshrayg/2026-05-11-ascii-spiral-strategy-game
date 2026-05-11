(function() {
    // Game Constants and Initial State
    const GAME_SIZE = 10; // 10x10 grid
    const INITIAL_RESOURCES = 5;
    const MAX_TURNS = 20;

    // Define gameState in global scope
    window.gameState = {
        turn: 1,
        playerPosition: { x: Math.floor(GAME_SIZE / 2), y: Math.floor(GAME_SIZE / 2) },
        resources: INITIAL_RESOURCES,
        map: [],
        gameOver: false
    };

    // Initialize an empty map with random resources
    function generateMap() {
        const newMap = [];
        for (let y = 0; y < GAME_SIZE; y++) {
            const row = [];
            for (let x = 0; x < GAME_SIZE; x++) {
                if (Math.random() < 0.2) {
                    row.push('R'); // Resource point
                } else {
                    row.push('.'); // Empty space
                }
            }
            newMap.push(row);
        }
        return newMap;
    }

    // Draw the current game state as an ASCII map
    function renderASCIIMap() {
        const { map, playerPosition } = gameState;
        const renderedMap = map.map((row, y) => {
            return row.map((cell, x) => {
                if (x === playerPosition.x && y === playerPosition.y) {
                    return 'P'; // Player position
                }
                return cell;
            }).join('');
        }).join('\n');
        return renderedMap;
    }

    // Process player commands
    function processCommand(command, callback) {
        if (gameState.gameOver) {
            callback(null, "Game over. Please refresh the page to start a new game.");
            return;
        }

        const commandParts = command.split(' ');
        const action = commandParts[0].toLowerCase();
        const { playerPosition } = gameState;

        let logMessage = '';

        if (['move', 'm'].includes(action)) {
            const direction = commandParts[1]?.toLowerCase();

            // Calculate new position
            const newPosition = { ...playerPosition };
            if (direction === 'up' && playerPosition.y > 0) {
                newPosition.y -= 1;
            } else if (direction === 'down' && playerPosition.y < GAME_SIZE - 1) {
                newPosition.y += 1;
            } else if (direction === 'left' && playerPosition.x > 0) {
                newPosition.x -= 1;
            } else if (direction === 'right' && playerPosition.x < GAME_SIZE - 1) {
                newPosition.x += 1;
            } else {
                logMessage = `Invalid move direction: ${direction || 'none'}. Use 'up', 'down', 'left', or 'right'.`;
            }

            if (!logMessage && (newPosition.x !== playerPosition.x || newPosition.y !== playerPosition.y)) {
                gameState.playerPosition = newPosition;
                const currentTile = gameState.map[newPosition.y][newPosition.x];

                if (currentTile === 'R') {
                    gameState.resources += 1;
                    gameState.map[newPosition.y][newPosition.x] = '.'; // Collect the resource
                    logMessage = 'You collected a resource!';
                } else {
                    logMessage = `You moved ${direction}.`;
                }
                gameState.turn++;
            }
        } else if (['gather', 'collect'].includes(action)) {
            const currentTile = gameState.map[playerPosition.y][playerPosition.x];
            if (currentTile === 'R') {
                gameState.resources += 1;
                gameState.map[playerPosition.y][playerPosition.x] = '.'; // Collect the resource
                logMessage = 'You gathered a resource!';
            } else {
                logMessage = 'No resources here to gather.';
            }
            gameState.turn++;
        } else if (['end', 'wait'].includes(action)) {
            logMessage = 'You ended your turn.';
            gameState.turn++;
        } else {
            logMessage = `Unknown command: ${command}`;
        }

        if (gameState.turn > MAX_TURNS || gameState.resources <= 0) {
            gameState.gameOver = true;
            logMessage += ' Game over! Thank you for playing. Refresh to play again.';
        }

        // Update display after processing the command
        const asciiState = renderASCIIMap();
        callback(asciiState, logMessage);
    }

    // Initialize the game
    function initializeGame(callback) {
        gameState.map = generateMap();
        gameState.turn = 1;
        gameState.resources = INITIAL_RESOURCES;
        gameState.playerPosition = { x: Math.floor(GAME_SIZE / 2), y: Math.floor(GAME_SIZE / 2) };
        gameState.gameOver = false;
        const asciiState = renderASCIIMap();
        callback(asciiState, 'Game initialized. Good luck! Resources: ' + gameState.resources);
    }

    // Expose game functions to the global scope
    window.initializeGame = initializeGame;
    window.processCommand = processCommand;
    window.renderASCIIMap = renderASCIIMap;
})();