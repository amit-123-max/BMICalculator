let uheight = document.getElementById('height')
let uweight = document.getElementById('weight')

let result = document.getElementById('results')
let cal = document.getElementById('cal')

cal.addEventListener('click',()=>{
    let h = uheight.value/100;
    let w = uweight.value;

    if(!h || !w || h<=0 || w<=0){
        result.innerText = "Enter Valid data";
    }
    else{
    let ans = (w)/(h*h);
    result.innerText = ans.toFixed(2);
    }
})

