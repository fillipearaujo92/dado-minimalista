document.addEventListener('DOMContentLoaded', () => {
    const appContainer = document.getElementById('app-container');
    const overlay = document.getElementById('overlay');
    const diceElements = [document.getElementById('dice1'), document.getElementById('dice2')];
    let activeDiceIndex = 0;
    let isRolling = false;

    function drawDiceFace(element, number) {
        element.className = 'dice';
        element.classList.add(`face-${number}`);
        element.innerHTML = '';

        for (let i = 0; i < number; i++) {
            const dot = document.createElement('div');
            dot.className = 'dot';
            element.appendChild(dot);
        }
    }

    function animateRoll(callback) {
        let rollCount = 0;
        const maxRolls = 12;

        const rollInterval = setInterval(() => {
            if (rollCount >= maxRolls) {
            clearInterval(rollInterval);
            callback();
            return;
            }

            const currentDice = diceElements[activeDiceIndex];
            const nextDice = diceElements[1 - activeDiceIndex];

            const randomFace = Math.floor(Math.random() * 6) + 1;
            drawDiceFace(nextDice, randomFace);
            appContainer.style.backgroundColor = `var(--color-${randomFace})`;

            requestAnimationFrame(() => {
            currentDice.classList.add('is-exiting');
            nextDice.classList.add('is-entering');
            });

            activeDiceIndex = 1 - activeDiceIndex;
            rollCount++;
        }, 150);
    }

    function rollDice() {
        if (isRolling) return;
        isRolling = true;

        overlay.classList.add('hidden');

        animateRoll(() => {
            const finalResult = Math.floor(Math.random() * 6) + 1;
            const finalDice = diceElements[activeDiceIndex];

            drawDiceFace(finalDice, finalResult);
            appContainer.style.backgroundColor = `var(--color-${finalResult})`;

            finalDice.classList.remove('is-exiting');
            finalDice.classList.add('is-entering');

            setTimeout(() => {
            finalDice.classList.remove('is-entering');
            finalDice.classList.add('is-exiting');

            setTimeout(() => {
                appContainer.style.backgroundColor = 'var(--initial-bg)';
                overlay.classList.remove('hidden');
                isRolling = false;
            }, 400);

            }, 4000);
        });
    }

    overlay.addEventListener('click', rollDice);

});