const rows = 6;
const cols = 6;
let aktuellesBildCounter = -1;
let aktuellesBild = "";
let bilder = [];

let hiddenTiles = [];

async function ordnerWaehlen() {
    const dirHandle = await window.showDirectoryPicker();

    for await (const entry of dirHandle.values()) {
        if (entry.kind === "file") {
            if (/\.(jpg|jpeg|png|webp)$/i.test(entry.name)) {
                bilder.push(entry);
            }
        }
    }

    aktuellesBildCounter = 0;
    aktuellesBild = bilder[0];
    let bildElement = document.getElementById("bild");
    bildElement.src = URL.createObjectURL(await aktuellesBild.getFile());

    createGrid();
    console.log(bilder);
}

function createGrid(){

    const game = document.getElementById("game");

    hiddenTiles = [];

    document.querySelectorAll(".cover").forEach(e=>e.remove());

    const tileWidth = 1200 / cols;
    const tileHeight = 750 / rows;

    for(let r=0;r<rows;r++){
        for(let c=0;c<cols;c++){

            const tile = document.createElement("div");

            tile.classList.add("cover");

            tile.style.width = tileWidth + "px";
            tile.style.height = tileHeight + "px";

            tile.style.left = (c*tileWidth) + "px";
            tile.style.top = (r*tileHeight) + "px";

            tile.addEventListener("click", () => {
                tile.remove();

                hiddenTiles = hiddenTiles.filter(t => t !== tile);

                console.log(`Feld ${r}/${c} aufgedeckt`);
            });

            game.appendChild(tile);
            hiddenTiles.push(tile);
        }
    }
}

function revealTile(){

    if(hiddenTiles.length===0) return;

    const index = Math.floor(Math.random()*hiddenTiles.length);

    hiddenTiles[index].remove();

    hiddenTiles.splice(index,1);
}

function revealAllTiles(){

    hiddenTiles.forEach(e=>e.remove());
    hiddenTiles = [];
}

async function newGame(){
    if(bilder.length > 0 && aktuellesBildCounter < bilder.length){
        aktuellesBildCounter++;
        aktuellesBild = bilder[aktuellesBildCounter];
    } else{
        aktuellesBildCounter = 0;
        aktuellesBild = bilder[0];
    }

    let bildElement = document.getElementById("bild");
    bildElement.src = URL.createObjectURL(await aktuellesBild.getFile());
    
    createGrid();
}

createGrid();