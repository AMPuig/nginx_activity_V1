# The Infinite Tesselating Swamp

A simple terminal game in Java. You're lost in a swamp on a grid that
wraps around at the edges (walk off the north side and you appear on
the south side, and so on). Find the exit using the distance readout,
calculated with the Pythagorean theorem.

## How to play

```
javac SwampGame.java
java SwampGame
```

Enter a grid size when prompted, then move with `N`, `E`, `S`, or `W`
each turn. The distance to the exit is shown after every move — get it
to zero to win.
