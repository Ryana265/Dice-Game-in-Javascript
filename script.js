'use strict';
const score0 = document.getElementById('score--0')
const score1 = document.getElementById('score--1')
const current0 = document.getElementById('current--0')
const current1 = document.getElementById('current--1')
const diceImg = document.querySelector('.dice')
const newDice = document.querySelector('.btn--new')
const rollDice = document.querySelector('.btn--roll')
const holdDice = document.querySelector('.btn--hold')
const player0 = document.querySelector('.player--0')
const player1 = document.querySelector('.player--1')

let currentScore, activePlayer, score, playing

const init = () => {
    currentScore = 0
    activePlayer = 0
    score = [0, 0]
    playing = true
    score0.textContent = 0
    score1.textContent = 0
    current0.textContent = 0
    current1.textContent = 0
    player0.classList.remove('player--winner')
    player1.classList.remove('player--winner')
    player0.classList.add('player--active')
    player1.classList.remove('player--active')
}
init()

const switchPlayer = () => {
    document.getElementById(`current--${activePlayer}`).textContent = 0
    currentScore = 0
    activePlayer = activePlayer === 0 ? 1 : 0
    player0.classList.toggle('player--active')
    player1.classList.toggle('player--active')
}

rollDice.addEventListener('click', function () {
    if (playing) {
        const dice = Math.trunc(Math.random() * 6 + 1)
        diceImg.classList.remove('hidden')
        diceImg.src = `./assets/dice-${dice}.png`
        if (dice !== 1) {
            currentScore += dice
            document.getElementById(`current--${activePlayer}`).textContent = currentScore
        } else {
            switchPlayer()
        }
    }
})

holdDice.addEventListener('click', function () {
    if (playing) {
        score[activePlayer] += currentScore
        document.getElementById(`score--${activePlayer}`).textContent = score[activePlayer]
        if (score[activePlayer] >= 10) {
            playing = false
            document.querySelector(`.player--${activePlayer}`).classList.add('player--winner')
            document.querySelector(`.player--${activePlayer}`).classList.remove('player--active')

        } else { switchPlayer() }
    }
})

newDice.addEventListener('click', function () {
    init()
})




