const containerDiv = document.querySelector("#container")

function getRandomNumber() {
    return Math.floor(Math.random() * 256); // 0–255 inclusive
}

function getRandomColor(alpha) {
    return `rgba(${getRandomNumber()}, ${getRandomNumber()}, ${getRandomNumber()}, ${alpha})`;
}


const noOfGridsBtn = document.querySelector("#no_of_grids")
noOfGridsBtn.addEventListener("click",(event)=>{
    const userInput = prompt("What is the number of squares per side for the grid? (1-100)");
    if (userInput === null) return;
    const size = Number(userInput);

    if (!Number.isInteger(size) || size < 1 || size > 100) {
        alert("Please enter a whole number between 1 and 100.");
        return;
    }
    
    generateGrid(size)
})

function generateGrid(no_of_grids){
    containerDiv.innerHTML = ""
    const square_length = 480 / no_of_grids
    for (let i=0; i < no_of_grids; i++){
        for (let j=0; j < no_of_grids; j++){
            const newgrid = document.createElement('div')
            newgrid.classList.add("square")
            containerDiv.appendChild(newgrid)
            newgrid.style.width = `${square_length}px`;
            newgrid.style.height = `${square_length}px`;
            let darkness = 0;   // each square remembers its own level

            newgrid.addEventListener("mouseenter", () => {
                darkness = Math.min(darkness + 0.1, 1);
                newgrid.style.backgroundColor = getRandomColor(darkness);
            })
        }
    }
}

generateGrid(16)
