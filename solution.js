const n = 4; // The maximum number in the pattern
const size = 2 * n - 1; // This equals 7 for a max number of 4

for (let i = 0; i < size; i++) {
    let rowOutput = "";
    for (let j = 0; j < size; j++) {
        // Calculate the distance from the center for both row and column
        // Math.abs(i - (n - 1)) gives the distance from the middle index (3)
        let rowDist = Math.abs(i - (n - 1));
        let colDist = Math.abs(j - (n - 1));
        
        // The value is the maximum of these two distances + 1
        let value = Math.max(rowDist, colDist) + 1;
        
        rowOutput += value + " ";
    }
    // Print the row and trim any extra trailing space
    console.log(rowOutput.trimEnd());
}
