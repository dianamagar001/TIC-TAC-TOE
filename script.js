let boxes=document.querySelectorAll(".box");
//9 ota html ma vayeko box lai selectt garni

let resetBtn=document.querySelector("#reset-btn");
let newGameBtn=document.querySelector("#new-btn");
//reset ani new button html bata select

let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

//winner dekhune meesage container r text select garne

let turnx=true;
//turn=0 ko turn
//false=x kp turn

const winPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];
//tic tac ma jitna milney sabai combination(row,colunm,diaginal

const resetGame=()=>{
    turnx=true;
    enableBoxes();
    msgContainer.classList.add("hide");



}
// game feri suru huncha , 0 bata game start, sab box khali ani (wiiner wala message hide huncha)
boxes.forEach(box=>{
    box.addEventListener("click",()=>{
        console.log("box clicked");

        // harek box ma click wala event add gareko
        if(turnx){
            box.innerText="x";
            turnx=false;
        }else{
            box.innerText="0";
            turnx=true;

            // yaha chai 0 ko turn vaye 0
            //x ko turn vaye x
            // ani palai palo turn switch huncha
        }
        box.disabled=true;
        checkWinner();
        
        //ek palta click vayeko athawa x,0 lekheko change hudaina
        //r winner check huncha
    });
});
const disableBoxes =()=>{
    for(let box of boxes){
        box.disabled=true;
    }
    //game over vaye pachi box disable huncha click garna mildena

};
const enableBoxes =()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
        // new game suru athawa restartvayo vane box enable huncha click garna milcha
    }
};
const showWinner=(winner)=>{
    msg.innerText=`congraluations,winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
    //winner (x,0) dekhaincha ani message show huncha game dtop hunvha and box disable huncha


    };
    const checkWinner=()=>{
        for(pattern of winPatterns){
            // mathai ko describe gareko sabai winning pattern ma loop chalcha


            console.log([pattern[0]] ,
                boxes[pattern[1]], 
                boxes[pattern[2]]);
    console.log(boxes[pattern[0]].innerText, 
    boxes[pattern[1]].innerText, 
    boxes[pattern[2]].innerText);
    let pos1Val=boxes[pattern[0]].innerText;
    let pos2Val=boxes[pattern[1]].innerText;
    let pos3Val=boxes[pattern[2]].innerText;

//3 ota box ko valu lincha athawa x,0 xa ki xaina bhanera herna check garna

    if(pos1Val!="" && pos2Val!="" && pos3Val!=""){
        if(pos1Val===pos2Val && pos2Val===pos3Val){
            console.log("winner",pos1Val);
            showWinner(pos1Val);
        }
    }

    // yedi 3 ota box ma kei xa bhaney ani tei 3 ota box ko value same xa bhaney winner dekhaincha
// box khali cha xaina vanera check garne

    }
    
    

        newGameBtn.addEventListener("click",resetGame);
        resetBtn.addEventListener("click",resetGame);
        
    };
    // new game r reset button ma click vaye pachi game reset garne function call huncha
    //ani feri suru huncha
    