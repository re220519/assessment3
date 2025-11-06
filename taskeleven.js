//calculateArea(length, width, callback) that computes area of a rectangle and passes it to callback.
function calculateArea(length,width,callback){
    return 2*(length+width);
    callback();
}
console.log(calculateArea,area);
function area(n){
    console.log("area of retangle:",n)

}