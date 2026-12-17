# Salet
 
CISW 400 Final Project: a word game that gives entropy feedback on every guess.
 
## About
 
[3Blue1Brown](https://www.youtube.com/watch?v=v68zYyaEmEA) made an excellent video on using information theory to play Wordle well. The idea is to choose each guess by its entropy, or how evenly it splits the remaining possible answers. A high-entropy guess eliminates as much of the word pool as possible on average, which minimizes the number of guesses needed.
 
Plenty of great tools already use this idea to suggest the best guess. Salet takes a different approach. You play a mock game, and after each guess it shows you how your choice compared, so you learn to make better guesses yourself when you play the real daily game.
 
The name comes from SALET, one of the strongest known opening guesses, and my favorite opener since I learned about this topic.
 
## Features
 
After each guess, Salet shows:
 
- The usual green, yellow and gray tile feedback
- The entropy of your guess, in bits
- How many possible answers remain
- The highest-entropy guess you could have made, and that answer's own entropy
 
### Stretch goals
 
- Information actually gained versus expected, to separate skill from luck. I have ideas how to work out that math and represent it, but I am writing this project for client-site JS, not for a class on information theory. This comes if everything else gets done.
- Web worker, if needed. There is a real risk that the number of calculations put some pressure on JS and impact the page. In my own past projects I had succes implementing a worker to keep the page running smoothly. I will keep that option open.
- On-screen keyboard. iPhone keyboard cannot provide feedback on what letters are ruled out and I would like to emulate that feature but I've never made a keyboard before.
- Saved scores with Back4App. Leaderboard tracks net Entropy difference from max potential entropy score, NOT least guesses.
 
## Built with
 
HTML, CSS and JavaScript. The entropy scoring builds on a Wordle solver I previously wrote as a C++ command-line program; this project brings that logic to the browser as an interactive game.
 
## Credits 
 
- Strategy based on 3Blue1Brown's video [Solving Wordle using information theory](https://www.youtube.com/watch?v=v68zYyaEmEA)
 
Wordle is a trademark of the New York Times. I am simply a long-time fan and neither I nor this project have any affiliation with them or the game Wordle. 
 
