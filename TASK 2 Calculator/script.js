const outputBox = document.getElementById("screenPanel");

function insertValue(symbol){

    outputBox.value += symbol;

}

function clearScreen(){

    outputBox.value="";

}

function removeLast(){

    outputBox.value=outputBox.value.slice(0,-1);

}

function calculateAnswer(){

    try{

        outputBox.value=eval(outputBox.value);

    }

    catch{

        outputBox.value="Error";

    }

}