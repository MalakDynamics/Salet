const panel = document.querySelector('#game-stats');

const formatBits = (bits) => bits.toFixed(2);

const luckLabel = (luck) => {
    if (luck > 0) return `Lucky +${formatBits(luck)}`;
    if (luck < 0) return `Unlucky ${formatBits(luck)}`;
    return 'Even';
};

export const clearPanel = () => { panel.innerHTML = '' };



// Turn data submitted must be defined object as shown
export const addTurnData = ({
    turn = 0,
    wordUsed = 'xxxxx',
    expectedBits = 0,
    actualBits = 0,
    previousOptionCount = 0,
    remainingOptionCount = 0,
    bestGuess = 'xxxxx',
    bestGuessBits = 0
} = {}) => {
    const luck = actualBits - expectedBits;
    const template = document.createElement('template');

    template.innerHTML = `
        <div class="turn-data">
            <div class="turn-data__upper">
                <div class="upper-data">
                    <span class="upper-data__round">0${turn}</span>
                    <span class="upper-data__word">${wordUsed}</span>
                </div>
                <div class="upper-luck" data-lucky="${luck >= 0}">${luckLabel(luck)}</div>
            </div>
            <dl class="turn-data__stats">
                <div>
                    <dt>Expected</dt>
                    <dd>${formatBits(expectedBits)} bits</dd>
                </div>
                <div>
                    <dt>Actual</dt>
                    <dd>${formatBits(actualBits)} bits</dd>
                </div>
                <div>
                    <dt>Pool</dt>
                    <dd>${previousOptionCount.toLocaleString()} → ${remainingOptionCount.toLocaleString()}</dd>
                </div>
                <div>
                    <dt>Best ${turn == 1 ? 'Opener' : 'Guess'}</dt>
                    <dd>${bestGuess} ⋅ ${formatBits(bestGuessBits)}</dd>
                </div>
            </dl>
        </div>`;

    panel.append(template.content);
    document.querySelector('#turn-number').textContent = turn;
};
