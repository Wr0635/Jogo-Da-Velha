```html
<!DOCTYPE html>
<html lang="pt-pt">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>Tic Tac Toe Ultra</title>
    <style>
        :root {
            --bg: #0a0a0c;
            --card: #15151e;
            --cyan: #00f2ff;
            --pink: #ff00ea;
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: sans-serif;
            user-select: none;
        }

        body {
            background-color: var(--bg);
            color: white;
            height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0;
        }

        .game-container {
            width: 90%;
            max-width: 360px;
            background: var(--card);
            padding: 20px;
            border-radius: 20px;
            text-align: center;
            box-shadow: 0 10px 30px rgba(0,0,0,0.5);
            border: 1px solid rgba(255,255,255,0.05);
        }

        .stats {
            display: flex;
            justify-content: space-between;
            margin-bottom: 20px;
            font-size: 12px;
            font-weight: bold;
            color: #888;
        }

        .stats span {
            background: #222;
            padding: 5px 10px;
            border-radius: 10px;
        }

        h1 {
            font-size: 22px;
            margin-bottom: 20px;
            letter-spacing: 1px;
        }

        h1 span { color: var(--cyan); }

        .board {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 10px;
            margin-bottom: 20px;
        }

        .cell {
            aspect-ratio: 1;
            background: #1e1e2d;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 40px;
            font-weight: bold;
            cursor: pointer;
            transition: 0.2s;
        }

        .cell:active { transform: scale(0.9); }
        .cell.x { color: var(--cyan); }
        .cell.o { color: var(--pink); }

        .btn {
            width: 100%;
            padding: 15px;
            border: none;
            border-radius: 12px;
            background: linear-gradient(45deg, var(--cyan), #006aff);
            color: white;
            font-weight: bold;
            font-size: 16px;
            cursor: pointer;
        }

        /* Overlay */
        .overlay {
            position: absolute;
            top: 0; left: 0; right: 0; bottom: 0;
            background: rgba(0,0,0,0.9);
            border-radius: 20px;
            display: none;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            z-index: 10;
        }

        .overlay.active { display: flex; }
        .win-msg { color: var(--cyan); font-size: 24px; margin-bottom: 20px; }
        .lose-msg { color: var(--pink); font-size: 24px; margin-bottom: 20px; }
    </style>
</head>
<body>

    <div class="game-container">
        <div id="resultScreen" class="overlay">
            <div id="statusTxt" class="win-msg">GANHOU!</div>
            <button onclick="closeResult()" class="btn" style="width: auto; padding: 10px 30px;">PRÓXIMO</button>
        </div>

        <div class="stats">
            <span id="lvl">NÍVEL 1</span>
            <span id="vits">VITÓRIAS: 0</span>
        </div>

        <h1>TIC TAC <span>TOE</span></h1>

        <div id="board" class="board">
            <div class="cell" onclick="play(0)" id="c0"></div>
            <div class="cell" onclick="play(1)" id="c1"></div>
            <div class="cell" onclick="play(2)" id="c2"></div>
            <div class="cell" onclick="play(3)" id="c3"></div>
            <div class="cell" onclick="play(4)" id="c4"></div>
            <div class="cell" onclick="play(5)" id="c5"></div>
            <div class="cell" onclick="play(6)" id="c6"></div>
            <div class="cell" onclick="play(7)" id="c7"></div>
            <div class="cell" onclick="play(8)" id="c8"></div>
        </div>

        <p id="info" style="font-size: 10px; color: #555;">Dificuldade: Normal</p>
    </div>

    <script>
        let level = 1;
        let wins = 0;
        let board = ["","","","","","","","",""];
        let active = true;

        const winsCombos = [
            [0,1,2],[3,4,5],[6,7,8],
            [0,3,6],[1,4,7],[2,5,8],
            [0,4,8],[2,4,6]
        ];

        function play(i) {
            if(!active || board[i] !== "") return;
            
            board[i] = "X";
            document.getElementById('c'+i).innerText = "X";
            document.getElementById('c'+i).classList.add('x');

            if(check("X")) return end("win");
            if(board.every(s => s !== "")) return end("draw");

            active = false;
            setTimeout(ai, 500);
        }

        function ai() {
            let empty = board.map((v,i)=>v===""?i:null).filter(v=>v!==null);
            if(empty.length === 0) return;

            let move = empty[Math.floor(Math.random() * empty.length)];
            
            board[move] = "O";
            document.getElementById('c'+move).innerText = "O";
            document.getElementById('c'+move).classList.add('o');

            if(check("O")) return end("lose");
            if(board.every(s => s !== "")) return end("draw");
            
            active = true;
        }

        function check(p) {
            return winsCombos.some(c => c.every(i => board[i] === p));
        }

        function end(res) {
            active = false;
            const screen = document.getElementById('resultScreen');
            const txt = document.getElementById('statusTxt');

            if(res === "win") {
                txt.innerText = "GANHOU!";
                txt.className = "win-msg";
                level++; wins++;
            } else if(res === "lose") {
                txt.innerText = "PERDEU!";
                txt.className = "lose-msg";
            } else {
                txt.innerText = "EMPATE!";
                txt.className = "win-msg";
            }

            document.getElementById('lvl').innerText = "NÍVEL " + level;
            document.getElementById('vits').innerText = "VITÓRIAS: " + wins;
            screen.classList.add('active');
        }

        function closeResult() {
            board = ["","","","","","","","",""];
            document.querySelectorAll('.cell').forEach(c => {
                c.innerText = "";
                c.classList.remove('x', 'o');
            });
            document.getElementById('resultScreen').classList.remove('active');
            active = true;
        }
    </script>
</body>
</html>

```
