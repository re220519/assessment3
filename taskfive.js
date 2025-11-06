//Write a function to find the maximum of two numbers.
function maximum(a,b){
    if(a>b){
        return a
    }else if(b>a){
        return b
    }else{
        return "equal"
    }
}
console.log(maximum(2,2));