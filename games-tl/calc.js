function getHtmlChank () {
    let currentTierData = games.shift() || [];
    let htmlSemiChank = "";
    while (currentTierData.length > 0) {
        let currentGameData = currentTierData.shift();
        htmlSemiChank +=`<img src="../img/` + currentGameData[1] + `.avif" title="` + currentGameData[0] + `" alt="` + currentGameData[0] + `">`;
        console.log (htmlSemiChank);
    }
    return htmlSemiChank;
}

let htmlTable = "";
htmlTable += `<tr><td style="background-color:gold;color:black;font-size:max(2.5vw,20px);">S</td><td>`;
htmlTable += getHtmlChank ();
htmlTable += `</td></tr><tr><td style="background-color:blueviolet;color:black;font-size:max(2.5vw,20px);">A</td><td>`;
htmlTable += getHtmlChank ();
htmlTable += `</td></tr><tr><td style="background-color:dodgerblue;color:black;font-size:max(2.5vw,20px);">B</td><td>`;
htmlTable += getHtmlChank ();
htmlTable += `</td></tr><tr><td style="background-color:springgreen;color:black;font-size:max(2.5vw,20px);">C</td><td>`;
htmlTable += getHtmlChank ();
htmlTable += `</td></tr><tr><td style="background-color:saddlebrown;color:black;font-size:max(2.5vw,20px);">D<br>R<br>O<br>P</td><td>`;
htmlTable += getHtmlChank ();
htmlTable += `</td></tr>`;

function tableWrite() {
    document.getElementById("tl-table").innerHTML = htmlTable;
}

