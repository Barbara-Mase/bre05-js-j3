/*
Codes couleurs

jaune: #efec4f;
orange: #eca45c;
rouge: #e85b69;
violet:#956caf;
bleu: #427cf5;
vert: #4cee7e;
noir: #020e13;

*/

// let arraySection = document.getElementsByTagName("section");


function grid1()
{
    let grid1 = document.querySelector("section:first-of-type");
    let divs = grid1.getElementsByTagName("div");
    for (let i = 0; i < divs.length; i++) {
        divs[i].style.backgroundColor = "#020e13";
        }
}


function grid2() 
{
    
//Solution 1


// let grid2 = document.querySelector("section:nth-of-type(2)");
// let divsOdd = grid2.querySelectorAll("div:nth-of-type(odd)");
// for (let i = 0; i < divsOdd.length; i++) {
//     divsOdd[i].style.backgroundColor = "#4cee7e";
//     }
// let divsEven = grid2.querySelectorAll("div:nth-of-type(even)"); {
//     for (let i = 0; i < divsEven.length; i++) {
//     divsEven[i].style.backgroundColor = "#efec4f";
//     }
// }


// Solution 2

    let grid2 = document.querySelector("section:nth-of-type(2)");
    let divs = grid2.querySelectorAll("div");
    for (let i = 0; i < divs.length; i++) {
        if (i%2 === 0) {
            divs[i].style.backgroundColor = "#efec4f";
        }
        else {
            divs[i].style.backgroundColor = "#4cee7e";
        }
    
    }


}



function grid3()
{
    let grid3 = document.querySelector("section:nth-of-type(3)");
    let divs = grid3.querySelectorAll("div");
    for (let i = 0; i < divs.length; i++) {
        divs[0].style.backgroundColor = "#e85b69";
        divs[1].style.backgroundColor = "#eca45c";
        divs[2].style.backgroundColor = "#efec4f";
        divs[3].style.backgroundColor = "#4cee7e";
        divs[4].style.backgroundColor = "#427cf5";
        divs[5].style.backgroundColor = "#956caf";
    }
    
           //TEST
        
        
        // switch (divs[i]) {
        //     case 'div[0]' : 
        //         divs[0].style.backgroundColor = "#427cf5";
        //         break;
        //     default :
        //         divs[i].style.backgroundColor = "bleu";
        // }
}




function grid4()
{
    let grid4 = document.querySelector("section:nth-of-type(4)");
    let divs = grid4.querySelectorAll("div:not(:nth-of-type(5))");
     for (let i = 0; i < divs.length; i++) {
        divs[i].style.backgroundColor = "#020e13";
        }
    let greenDiv = grid4.querySelector("div:nth-of-type(5)")
    let greenColor = greenDiv.style.backgroundColor;
    greenDiv.style.backgroundColor = "#4cee7e";
    

}

function grid5()
{ 
    let grid5 = document.querySelector("section:nth-of-type(5)");
    let divsFirstLine = grid5.querySelectorAll("div:nth-of-type(-n+3)")
    for (let i = 0; i < divsFirstLine.length; i++) {
        divsFirstLine[i].style.backgroundColor = "#427cf5";
    }
    let divsSecondLine = grid5.querySelectorAll("div:nth-of-type(n+4)")
    for (let i = 0; i < divsSecondLine.length; i++) {
        if (i%2 === 0) {
            divsSecondLine[i].style.backgroundColor = "#956caf";
        }
        else {
            divsSecondLine[i].style.backgroundColor = "#e85b69";
        }
    }
    let divsLastLine = grid5.querySelectorAll("div:nth-of-type(n+7)")
        for (let i = 0; i < divsLastLine.length; i++) {
        if (i%2 === 0) {
            divsLastLine[i].style.backgroundColor = "#eca45c";
        }
        else {
            divsLastLine[i].style.backgroundColor = "#efec4f";
        }
    }

}

function grid6()
{
    let grid6 = document.querySelector("section:last-of-type");
    let divs = grid6.querySelectorAll("div")
    for (let i = 0; i < divs.length; i++) {
        if (i === 0 || i === 1 || i === 2) {
            divs[i].style.background = "linear-gradient(183deg,rgba(149, 108, 175, 1) 0%, rgba(66, 124, 245, 1) 100%)";
        } else if ( i === 3 || i === 4 || i === 5) { 
            divs[i].style.background = "linear-gradient(183deg,rgba(76, 238, 126, 1) 0%, rgba(239, 236, 79, 1) 100%)";
            
        } else {
            divs[i].style.background =  "linear-gradient(183deg,rgba(236, 164, 92, 1) 0%, rgba(232, 91, 105, 1) 100%)";
        }
    
    
    
       // TEST (NE FONCTIONNE PAS)
       
    //   switch (divs[i]) {
    //         case i === 0:
    //         case i === 1:
    //         case i === 2:
    //             divs[i].style.background = "linear-gradient(183deg,rgba(149, 108, 175, 1) 0%, rgba(66, 124, 245, 1) 100%)";
    //             break;
    //         case i === 3:
    //         case i === 4:
    //         case i === 5:
    //             divs[i].style.background = "linear-gradient(183deg,rgba(76, 238, 126, 1) 0%, rgba(239, 236, 79, 1) 100%)";
    //             break;
    //         case i === 6:
    //         case i === 7:
    //         case i === 8:
    //             divs[i].style.background =  "linear-gradient(183deg,rgba(236, 164, 92, 1) 0%, rgba(232, 91, 105, 1) 100%)";
    //             break;
    //         default: 
    //             divs[i].style.backgroundColor =  "blue";
    //             console.log("Un probleme est survenu");
    //   } 
    }
}

grid1();
grid2();
grid3();
grid4();
grid5();
grid6();

// Soft-wrap