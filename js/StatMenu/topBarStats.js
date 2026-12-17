import { LEGAL_ANSWERS } from "../../assets/wordle-lists/legal-answers.js";

const FULL_ANSWER_COUNT = LEGAL_ANSWERS.length;
const topStatsLastGuess = document.querySelector('#bits-word');
const topStatsRoundCounter = document.querySelector('#bits-turn');
const topStatsActualBits = document.querySelector('#bit-actual');
const topStatsExpectedBits = document.querySelector('#bit-expected');
const topStatsRemainingCount = document.querySelector('#remaining-count');


const updateLastGuess = (guess) => {
    topStatsLastGuess.innerHTML = guess.toLowerCase();
}

const updateRound = (round) => {
    topStatsRoundCounter.innerHTML = `0${round}`;
}

const updateLastGuessActualBits = (bitValue) => {
    topStatsActualBits.innerHTML = bitValue.toFixed(2);
}

const updateLastGuessExpectedBits = (bitValue) => {
    topStatsExpectedBits.innerHTML = bitValue.toFixed(2);
}

// Expects a list, but has protection cuz hahaha i am so deep in the thick of it
const updateRemainingAnswerOptions = (remainingwords, status) => {
    let value;
    if (status === 'won') {
        topStatsRemainingCount.textContent = 'DONE!';
        return;
    } else if (status === 'lost') {
        topStatsRemainingCount.textContent = '0.0';
        return;
    }
    if (Array.isArray(remainingwords)) {
        value = remainingwords.length
    } else { value = +remainingwords || 0; }
    topStatsRemainingCount.innerHTML = value.toLocaleString();

}

// Passed with no params will default it to standard
export function setTopStats( { 
    guess = 'xxxxx', 
    roundNum = 0, 
    actualBit = 0.00, 
    expectedBit = 0.00, 
    status = 'playing',
    remainingWords = FULL_ANSWER_COUNT
    } = {}) {
    updateLastGuess(guess);
    updateRound(roundNum);
    updateLastGuessActualBits(actualBit);
    updateLastGuessExpectedBits(expectedBit);
    updateRemainingAnswerOptions(remainingWords, status)
}