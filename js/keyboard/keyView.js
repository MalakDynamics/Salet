/*  
* Valid states:
* Green
* Yellow
* Absent
* Default
*/

export function markKey(key, state) {
    if (key.dataset.state === 'green') return; //green > yellow
    key.dataset.state = state;
}

function resetKeyState(key) {
    key.dataset.state = 'default'
}

export function resetAllKeys(keyboard) {
    keyboard.forEach(key => {
        resetKeyState(key);
    })
}

