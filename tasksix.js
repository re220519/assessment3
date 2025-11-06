//Write a function that finds the largest word in a string.
function largestword(str){
    let word=str.split(' ');
    let largest=''
   for(i=0;i<word.length;i++){
    if(word[i].length>largest.length){
        return word[i];
    }
   }
}
console.log(largestword("This is javascript"));