/*
Logic behind this strategy is that the only information we have available in this game comes from what
we can ascertain from guessing words. We guess a word, get a pattern, and from that we can
determine what words are and are not candidates for that games answer.

The goal of this strategy is for each word to provide as much information as possible. We are seeking to
spread all the candidates in as many buckets as possible, so any result we get from the guess is informative.

There are 3^5 combinations of green, yellow, and grey for a 5-letter word. we have 243 patterns we can bucket 
our answers into. In order to optimise the tens of millions of calculations we will be doing, we will represent
our match patterns as integers.

green = 2, yellow = 1, grey = 0

Example 1:
5 matching greens is 2-2-2-2-2: 
2*(1)       = 2
2*(3)       = 6
2*(3*3)     = 18
2*(3*3*3)   = 54
2*(3*3*3*3) = 162
Total: 242

Example 2:
A pattern of Grey-Grey-Yellow-Green-Yellow will be 0-0-1-2-1
pos 5 (Yellow): 1 × 1  = 1
pos 4 (Green):  2 × 3  = 6
pos 3 (Yellow): 1 × 9  = 9
pos 2 (Gray):   0 × 27 = 0
pos 1 (Gray):   0 × 81 = 0
Total: 16


Every turn we will filter out the values that are out of contention, and then calculate the pattern that will be produced for each guess word per potential answer, trying to find the guess that spreads out the candidates and gives us, on average the most information possible!
*/

// We want to make all comparisons numerical, so we put each word into the smallest array we can
// Smallest I can find in mozilla docs is Uint8Array.
export function encodeWord(word) {
    return Uint8Array.from(word, char => char.charCodeAt(0) - 97);
};


/*
any letters not matched green get added to an array for fast lookup
we add the leftover non-green letters from the answer into the array
and we deduct them as they appear in the guess. 

This hits on the yellow rule in wordle, which is important for this 
algorithm. For example, if the answer is "crane" and I guess "trees"
only the first e in "trees" should become yellow. Two yellows would
indicate to us that we have two misplaced e characters, and not accomodating
this rule will throw off the algorithm.

This will be done millions of times and needs to be quick as possible, MDN docs
led me to opt for Uint8Array as the best candidate.
*/
const leftovers = new Uint8Array(26);   
const digits  = new Uint8Array(5);

// Put in two words, get back a numeric number from 0 to 242 representative of the match pattern
export function getPatternValue(guess, answer) { 
    // Handle greens on first pass
    for (let i = 0; i < 5; i++) {
        if (guess[i] === answer[i]) {
            digits[i] = 2;
        } else { 
            digits[i] = 0; 
            leftovers[answer[i]]++; }
    }
    // Handles checking for misplaced letters without breaking rules for yellows
    for (let i = 0; i < 5; i++) {
        if (digits[i] === 0 && leftovers[guess[i]] > 0) { 
            digits[i] = 1; 
            leftovers[guess[i]]--; 
        }
    }
    // reset leftovers array for grays that never matched, only touch the parts in the array we already touched
    for (let i = 0; i < 5; i++) {
        leftovers[answer[i]] = 0;   // reset changed values in leftovers
    } 
    return digits[0]*81 + digits[1]*27 + digits[2]*9 + digits[3]*3 + digits[4];
};



// convert 0-242 numeric pattern value into array of 0-1-2 color code
// This could have absolutely been done with a string because we are not 
// going to be doing it a million times, but going for speed is fun.
// need to prebuild array of 5 since I am working backwards in the array and 
// don't want to have to unshift it as I go. 
export function patternFromValue(value) {
    let remainder = value;
    const patternArray = new Uint8Array(5);
    for (let i = 4; i >= 0; i--) {
        patternArray[i] = remainder % 3;
        remainder = Math.floor(remainder / 3);
    }
    return patternArray;
};



/*
Below is the math for expected bits. We take a guess and look at all possible outcomes,
looking at what pattern is produced with each possible answer, and we count up how many
times each pattern occurs. Spread between buckets is optimal, i.e. entropy it information.

We can then take that likelihood of occurrence and multiply it with its information value
with a clever formula that makes this whole project possible, deriving a numerical value in bits
*/

const patternOccurrences = new Uint16Array(243);   // pattern occurrence stores in array

export function expectedBitsFor(guess, answers) {
    patternOccurrences.fill(0);

    // iterate through all the possible answers
    for (const answer of answers) {
        patternOccurrences[getPatternValue(guess, answer)]++;
    }

    let bits = 0;
    for (let p = 0; p < 243; p++) {
        if (patternOccurrences[p] === 0) continue;
        const chance = patternOccurrences[p] / answers.length;
        bits += chance * Math.log2(1 / chance);
    }
    return bits;
}