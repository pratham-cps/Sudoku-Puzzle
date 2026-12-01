let puzzle = [
    1,0,0,0,0,7,0,9,0,
    0,3,0,0,2,0,0,0,8,
    0,0,9,6,0,0,5,0,0,
    0,0,5,3,0,0,9,0,0,
    0,1,0,0,8,0,0,0,2,
    6,0,0,0,0,4,0,0,0,
    3,0,0,0,0,0,0,1,0,
    0,4,0,0,0,0,0,0,7,
    0,0,7,0,0,0,3,0,0
];

let user=[...puzzle];

let solution = [
    1,6,2,8,5,7,4,9,3,
    5,3,4,1,2,9,6,7,8,
    7,8,9,6,4,3,5,2,1,
    4,7,5,3,1,2,9,8,6,
    9,1,3,5,8,6,7,4,2,
    6,2,8,7,9,4,1,3,5,
    3,5,6,4,7,8,2,1,9,
    2,4,1,9,3,5,8,6,7,
    8,9,7,2,6,1,3,5,4
];

let miss=0;
let mistakesDisplay=document.getElementById("mistakes");
let gameover=false;


let board=document.getElementById("board");
let cellsfilled=0;
let cellsfilledDisplay=document.getElementById("cells-filled");

function updatecells(){
    let count=0;
    for(let j=0;j<81;j++){
        if(user[j]!==0){
            count++;
        }
    }
    cellsfilledDisplay.textContent=count+"/81";
}

for(let i=0;i<81;i++){
   let cell= document.createElement("input");
    cell.className="cell";
    cell.type="text";
    cell.maxLength=1;
    cell.inputMode="numeric";
    cell.addEventListener("input",function(){
    if(gameover) return;

    if(cell.value!=="" && !"123456789".includes(cell.value)){
        cell.value="";
    }

    if(cell.value===""){
        user[i]=0;
        updatecells();
        return;
    }

    user[i]=Number(cell.value);
    updatecells();
    


    if(user[i]!==solution[i]){
        miss++;
        mistakesDisplay.textContent=miss+"/5";

        if(miss>=5){
            gameover=true;
            alert("GAME OVER");
            board.querySelectorAll("input").forEach(cell=>{
                cell.disabled=true;
            });
            return;
        }
    }

    if(user.every((val,i)=>val===solution[i])){
        gameover=true;
        alert("YOU WON");
        board.querySelectorAll("input").forEach(cell=>{
            cell.disabled=true;
        });
    }
});
    if(puzzle[i]!=0){
        cell.value=puzzle[i];
        cell.readOnly=true;

    }
    board.appendChild(cell);//imp

}

let reset=document.getElementById("reset");
reset.addEventListener("click",function(){
    user=[...puzzle];
    gameover=false;
    miss=0;
    cellsfilled=23;
    mistakesDisplay.textContent="0/5";
    cellsfilledDisplay.textContent="23/81";

    let cell=board.querySelectorAll("input");
    cell.forEach((cell,i)=>{
        cell.disabled=false;
        if(puzzle[i]===0){
            cell.value="";
        }else{
            cell.value=puzzle[i];
        }
        if(puzzle[i]===0){
            cell.readOnly=false;
        }else{
            cell.readOnly=true;
        }
    })


});






