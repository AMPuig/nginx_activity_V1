import java.util.Random;
import java.util.Scanner;

public class SwampGame {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        Random random = new Random();

        System.out.println("=== The Infinite Tesselating Swamp ===");
        System.out.print("Enter grid size (e.g. 5 for a 5x5 grid): ");
        int size = scanner.nextInt();

        int playerRow = random.nextInt(size);
        int playerCol = random.nextInt(size);

        // exit must not spawn too close to the player
        double minDistance = size / 2.0;
        int exitRow, exitCol;
        do {
            exitRow = random.nextInt(size);
            exitCol = random.nextInt(size);
        } while (distance(playerRow, playerCol, exitRow, exitCol) < minDistance);

        System.out.println("You are lost in the swamp. Find the exit!");
        System.out.println("Move using N, E, S, or W. The swamp wraps around at the edges.");

        boolean foundExit = false;

        while (!foundExit) {
            printGrid(size, playerRow, playerCol);

            double dist = distance(playerRow, playerCol, exitRow, exitCol);
            System.out.printf("Distance to exit: %.2f%n", dist);

            System.out.print("Move (N/E/S/W): ");
            String move = scanner.next().toUpperCase();

            if (move.equals("N")) {
                playerRow = (playerRow - 1 + size) % size;
            } else if (move.equals("S")) {
                playerRow = (playerRow + 1) % size;
            } else if (move.equals("E")) {
                playerCol = (playerCol + 1) % size;
            } else if (move.equals("W")) {
                playerCol = (playerCol - 1 + size) % size;
            } else {
                System.out.println("Invalid move. Use N, E, S, or W.");
                continue;
            }

            if (playerRow == exitRow && playerCol == exitCol) {
                foundExit = true;
            }
        }

        printGrid(size, playerRow, playerCol);
        System.out.println("You found the exit! You escaped the swamp!");

        scanner.close();
    }

    // Pythagorean theorem: distance = sqrt(a^2 + b^2)
    private static double distance(int row1, int col1, int row2, int col2) {
        int a = row1 - row2;
        int b = col1 - col2;
        return Math.sqrt(a * a + b * b);
    }

    private static void printGrid(int size, int playerRow, int playerCol) {
        for (int row = 0; row < size; row++) {
            for (int col = 0; col < size; col++) {
                if (row == playerRow && col == playerCol) {
                    System.out.print("P ");
                } else {
                    System.out.print(". ");
                }
            }
            System.out.println();
        }
    }
}
