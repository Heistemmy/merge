let selected = [];
let board = document.getElementById("board");

let tiles = [
    1, 1, 2,
    2, 3, 3,
    1, 2, 1
];

function drawBoard() {
    board.innerHTML = "";
    tiles.forEach((value, index) => {
        let t = document.createElement("div");
        t.className = "tile";
        t.textContent = value;
        t.dataset.index = index;
        t.onclick = () => selectTile(index);
        board.appendChild(t);
    });
}

function selectTile(i) {
    if (selected.length < 2 && !selected.includes(i)) {
        selected.push(i);
        board.children[i].classList.add("selected");
    }

    if (selected.length === 2) {
        setTimeout(checkMerge, 200);
    }
}

function checkMerge() {
    let [a, b] = selected;

    if (tiles[a] === tiles[b]) {
        tiles[a] += 1;

        let tileA = board.children[a];
        tileA.classList.add("merge-animation");

        tiles[b] = randomStartValue();
    }

    selected = [];
    drawBoard();
}

function randomStartValue() {
    return Math.floor(Math.random() * 2) + 1; // 1 or 2
}

drawBoard();
