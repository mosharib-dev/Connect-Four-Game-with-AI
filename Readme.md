# Week 4 – Connect Four Game with AI

A fully playable Connect Four game with Player vs Player and Player vs AI modes.

## Features

- 6 × 7 game board
- Player vs Player mode
- Player vs AI mode (AI uses Minimax algorithm)
- Win detection in all directions (horizontal, vertical, diagonal)
- Winning cells are highlighted
- Draw detection when board is full
- Restart button
- Clean turn-based status messages

## How to Run

1. Open the `week4-connect-four` folder
2. Double-click `index.html` to open in your browser
3. Choose a game mode and start playing

## File Structure

```
week4-connect-four/
├── index.html   → Page layout: board container, mode buttons, status bar
├── style.css    → Styling: grid cells, player colors, win highlight
├── board.js     → Grid data structure, drop logic, win detection
├── ai.js        → AI logic: Minimax algorithm with alpha-beta pruning
└── game.js      → Game controller: turn flow, player switching, restart
```

## How the AI Works

The AI uses the **Minimax algorithm** — it looks ahead several moves and picks the column that gives it the best outcome. It also uses **alpha-beta pruning** to skip branches that can't improve the result, making it faster.

Scoring is based on:
- Preferring the center column
- Blocking the player from winning
- Building its own sequences of 2, 3, and 4 pieces

## What I Learned

- Working with 2D arrays to represent a game board
- Using loops and conditions to detect win patterns
- Building a decision-making algorithm (Minimax)
- Splitting game logic across multiple files (modular design)
- Turn-based game flow and state management