const isNotNumeric = (val) => {
  if (typeof val === "number") return !Number.isFinite(val);
  if (typeof val !== "string" || val.trim() === "") return true;
  return !Number.isFinite(Number(val));
};

let games_S = [];
let games_A = [];
let games_B = [];
let games_C = [];
let games_D = [];

for (let i = 0; i < games.length; i = 0) {
    if (games[i].Status == "s" || games[i].Status == "S") {
        games_S.push(games.shift());
    }

    else if (games[i].Status == "a" || games[i].Status == "A") {
        games_A.push(games.shift());
    }

    else if (games[i].Status == "b" || games[i].Status == "B") {
        games_B.push(games.shift());
    }

    else if (games[i].Status == "c" || games[i].Status == "C") {
        games_C.push(games.shift());
    }
    
    else if (games[i].Status == "d" || games[i].Status == "D") {
        games_D.push(games.shift());
    }
    
    else if (games[i].Status == "h" || games[i].Status == "H") {
        games.shift();
    }
    
    else {
        let ga = games[i].score.Chill;
        let gb = games[i].score.Flex;
        let gc = 10 - games[i].score.Problems;
        let gd = games[i].score.Interaction;
        let ge = games[i].score.Immersion;
        let gf = games[i].score.Emotions;

        if (isNotNumeric(ga) || isNotNumeric(gb) || isNotNumeric(gc) || isNotNumeric(gd) || isNotNumeric(ge) || isNotNumeric(gf)) {
            
        }
        else {
            games[i].rating = (ga + gb + gc + gd + ge + gf) / 6;
        }

        if (games[i].rating > 6.5) {
            games_A.push(games.shift());
        }

        else if (games[i].rating > 3.5) {
            games_B.push(games.shift());
        }
        else if (games[i].rating > 0) {
            games_C .push(games.shift());
        }
        else {
            console.warn("! " + games[i].rating + "\n" + games[i]);
            games.shift();
        }
    }
}

games_A.sort((a, b) => b.rating - a.rating);
games_B.sort((a, b) => b.rating - a.rating);
games_C.sort((a, b) => b.rating - a.rating);

function listWrite () { 
    let wa = `<img src="../img/`;
    let wb = `.avif" title="`;
    let wc = `" alt="`;
    let wd = `">`;
    
    let w = `<tr><td style="background-color:gold;color:black;font-size:max(2.5vw,20px);">S</td><td>`;
    let wt = "";
    for (let i = 0; games_S.length > 0; i = 0) {
        wt = wt + wa + games_S[0].icoPath + wb + games_S[0].name + wc + games_S[0].name + wd;
        games_S.shift();
    }
    w = w + wt;
    wt = "";
    w = w + `</td></tr><tr><td style="background-color:blueviolet;color:black;font-size:max(2.5vw,20px);">A</td><td>`;
    for (let i = 0; games_A.length > 0; i = 0) {
        wt = wt + wa + games_A[0].icoPath + wb + games_A[0].name + wc + games_A[0].name + wd;
        games_A.shift();
    }
    w = w + wt;
    wt = "";
    w = w + `</td></tr><tr><td style="background-color:dodgerblue;color:black;font-size:max(2.5vw,20px);">B</td><td>`;
    for (let i = 0; games_B.length > 0; i = 0) {
        wt = wt + wa + games_B[0].icoPath + wb + games_B[0].name + wc + games_B[0].name + wd;
        games_B.shift();
      }
    w = w + wt;
    wt = "";
    w = w + `</td></tr><tr><td style="background-color:springgreen;color:black;font-size:max(2.5vw,20px);">C</td><td>`;
    for (let i = 0; games_C.length > 0; i = 0) {
        wt = wt + wa + games_C[0].icoPath + wb + games_C[0].name + wc + games_C[0].name + wd;
        games_C.shift();
    }
    w = w + wt;
    wt = "";
    //w = w + `</td></tr><tr><td style="background-color:saddlebrown;color:black;font-size:max(2.5vw,20px);">D<br>R<br>O<br>P</td><td>`;
    w = w + `</td></tr><tr><td style="background-color:saddlebrown;color:black;font-size:max(2.5vw,20px);">D<br>R<br>O<br>P</td><td>`;
    for (let i = 0; games_D.length > 0; i = 0) {
        wt = wt + wa + games_D[0].icoPath + wb + games_D[0].name + wc + games_D[0].name + wd;
        games_D.shift();
    }
    w = w + wt;
    wt = "";
    w = w + `</td></tr>`;
    return w;
}

function tableWrite() {
    document.getElementById("tl-table").innerHTML = listWrite();
    
}