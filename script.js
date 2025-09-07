const inputEl = document.getElementById("input");
const resultEl = document.getElementById("result");
const errorEl = document.getElementById("error");
let errorTime;
let resultTime;
function weightCalculation(){

    if(inputEl.value <= 0 || isNaN(inputEl.value)){

        errorEl.innerText = 'Enter a valid number';
        resultEl.innerText = '';
        clearTimeout(errorTime);
       errorTime = setTimeout(() => {

            errorEl.innerText = '';
            inputEl.value = '';

        }, 2000);
    
    }else{
        
        resultEl.innerText = (+inputEl.value / 2.2).toFixed(2);
        clearTimeout(resultTime);
        errorEl.innerText = '';
        resultTime = setTimeout(() => {
        
            resultEl.innerText = '';
            inputEl.value = '';
        }, 10000);
    }
 
}

inputEl.addEventListener("input", weightCalculation);