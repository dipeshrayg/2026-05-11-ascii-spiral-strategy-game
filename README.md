# ASCII Spiral Strategy Game

Welcome to the **ASCII Spiral Strategy Game**, a minimalistic turn-based strategy game that combines the charm of classic ASCII art with challenging strategic gameplay. Your mission is to navigate a procedurally generated grid, collect resources, and survive for as many turns as possible while making tactical decisions with limited visual information.

---

## Table of Contents
- [Introduction](#introduction)
- [Gameplay](#gameplay)
  - [Goal](#goal)
  - [Controls](#controls)
  - [Commands](#commands)
- [Development](#development)
  - [Project Structure](#project-structure)
  - [Procedural Generation](#procedural-generation)
  - [Game Logic](#game-logic)
  - [Running the Game](#running-the-game)
  - [Future Improvements](#future-improvements)

---

## Introduction

This game is designed to challenge players to think strategically in a limited visual environment. By blending procedural generation with ASCII-based visuals, we aim to evoke a nostalgic yet innovative gaming experience. 

Prepare to step into a 10x10 grid, where each decision matters. Will you explore, gather resources, or conserve your actions? The choice is yours!

---

## Gameplay

### Goal
Your objective is to gather resources scattered across the grid, manage your limited resources efficiently, and survive as long as possible up to a maximum of 20 turns. Use every turn wisely to make the most of your journey.

### Controls
1. **Command Input**: Type commands into the input box to perform actions (e.g., move, gather resources, etc.).
2. **Submit Button**: Click the **Submit** button or press **Enter** after typing a command to execute it.
3. **ASCII Map**: The current game state is visualized as ASCII art. Your player's position is represented by `P`, while `R` indicates resources available on the map.

### Commands
- `move up` / `move down` / `move left` / `move right`: Move your player one tile in the specified direction.
- `gather`: Collect resources from your current tile if available.
- `end turn`: End your turn without taking any other action.

You can combine commands like "move up gather" to move and gather resources in the same turn if applicable.

---

## Development

The **ASCII Spiral Strategy Game** is a simple single-page web application written entirely in HTML, CSS, and JavaScript. It demonstrates the following key development concepts:

1. **Turn-based Gameplay**: Players take turns to perform actions, with the game state progressing upon each turn.
2. **Procedural Map Generation**: Each game session generates a new 10x10 grid populated with randomly distributed resources.
3. **Dynamic ASCII Visualization**: The game state is rendered as an ASCII map that updates dynamically after every player action.
4. **Resource Management**: The game involves strategic allocation of limited resources to maximize survival and success.
5. **Basic AI (optional for future versions)**: Potential for implementing AI-controlled characters or challenges.

### Project Structure
```plaintext
ascii-spiral-strategy-game/
├── index.html      # Main game interface (HTML layout)
├── style.css       # Styling for the game
├── game.js         # Game logic and mechanics
├── README.md       # Documentation and instructions
├── assets.md       # ASCII art resources and design notes
└── examples.txt    # Sample gameplay scenarios and examples
```

### Procedural Generation
The map generation is handled in `game.js`. The map is a 10x10 grid where:
- `.` represents empty terrain.
- `R` represents a resource tile, randomly placed with a 20% chance per tile.
- `P` represents the player.

The procedural generation ensures every game is unique, requiring players to adapt their strategy.

### Game Logic
The core game logic is implemented in `game.js`, which tracks the player's position, resources, and turn count. Each player action updates the internal game state, and the changes are reflected in the ASCII display and the game log.

### Running the Game
To play the game:
1. Download or clone the repository.
2. Open `index.html` in your browser.
3. Start playing by typing commands into the input box and clicking the **Submit** button or pressing **Enter**.

No additional setup or installation is required.

### Future Improvements
Potential future features include:
- **Advanced AI Opponents**: Introduce competing AI players to increase the challenge.
- **Expanded Maps**: Allow players to explore larger maps or procedurally link multiple maps.
- **Multiplayer Mode**: Add an online multiplayer mode for competitive play.
- **More Actions**: Include advanced commands like building structures, crafting, or alliances.
- **Scoring System**: Implement a scoring system to evaluate player performance.

---

Thank you for playing **ASCII Spiral Strategy Game**! We hope you enjoy this unique blend of visual minimalism and strategic depth. If you have any feedback or suggestions, feel free to contribute to the project on GitHub.