# Snake vs. Block - Cocos Creator Game

This is a classic "Snake vs. Block" game built using the Cocos Creator engine. The player controls a snake that grows by collecting pickups while trying to break through numbered blocks that decrease its length. The goal is to survive as long as possible and achieve a high score.

## Cocos Creator Version

This project was developed and tested with **Cocos Creator 3.x**. While it may work with other versions, using version 3.x is recommended for full compatibility.

## Project Setup and Build

Follow these steps to get the game running on your local machine.

### 1. Prerequisites

*   **Cocos Creator 3.x**: Download and install it from the [official Cocos website](https://www.cocos.com/en/creator).
*   **Git**: To clone the repository.

### 2. Setup

1.  **Clone the Repository**:
    ```bash
    git clone https://github.com/Ashokkumar709/QuriousBit.git
    ```
2.  **Open in Cocos Creator**:
    *   Launch the Cocos Creator Hub.
    *   Click the **Add** button and select the cloned project folder.
    *   Open the project from the project list.

3.  **Open the Main Scene**:
    *   In the **Assets** panel, navigate to `assets/scenes`.
    *   Double-click `Main.scene` to open it in the editor.

### 3. Build and Run

1.  **Run in Browser**:
    *   With the `Main.scene` open, click the **Play** button (▶) at the top of the editor to preview the game directly in your web browser.
2.  **Build for a Platform**:
    *   Go to **Project -> Build...** from the top menu.
    *   In the **Build** panel, create a new build task (e.g., for Web Mobile or Web Desktop).
    *   Configure the build options as needed.
    *   Click **Build** and then **Run** to see the final built project.

## Architecture Overview

The game's logic is organized into several key scripts that manage different aspects of gameplay.

*   **`GameFlow.ts`**: The central game manager. It controls the game state (MainMenu, Playing, GameOver), manages scene transitions, and coordinates between the UI and game logic.
*   **`Snake.ts`**: Manages the snake's behavior, including movement, growth, collision detection with blocks and pickups, and death.
*   **`InputController.ts`**: Handles player input (touch/mouse) to control the snake's direction.
*   **`Spawner.ts`**: Responsible for procedurally spawning rows of blocks and pickups at regular intervals.
*   **`ObjectPool.ts`**: A generic object pooling system used to efficiently reuse `Block` and `Pickup` objects, preventing performance issues from frequent instantiation and destruction.
*   **`UIManager.ts`**: Manages all UI elements, including displaying the main menu, game screen, and game-over screen, updating the score, and handling button clicks.
*   **`Block.ts` & `PickUp.ts`**: Define the behavior of the blocks and pickups, respectively.
*   **`CameraFollow.ts`**: Ensures the camera smoothly follows the snake's head as it moves up the screen.
*   **`Constants.ts`**: A central file to store shared constants and enums, such as game states and speeds.

## Performance Notes

*   **Object Pooling**: The game heavily relies on object pooling for blocks and pickups. The `ObjectPool.ts` script allows the game to recycle these objects instead of destroying and recreating them, which significantly improves performance and reduces garbage collection stutter, especially on mobile devices.

## Known Issues & Future Improvements

*   **Basic UI**: The UI is functional but minimal. It could be enhanced with better graphics, animations, and sound effects.
*   **No Sound**: The game currently has no audio. Adding sound effects for collisions, pickups, and background music would greatly improve the player experience.
*   **Limited Obstacle Variety**: The only obstacles are standard blocks. New types of blocks (e.g., moving blocks, indestructible blocks) could be added to increase difficulty and variety.

## Asset Credits

*   All scripts and game logic were created as part of this project.
*   Font files and default Cocos Creator assets are used under their respective licenses.
*   *(Add credits here if you use any third-party art, sound, or other assets)*