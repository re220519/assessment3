//Write a program to calculate the final price of a product:
//let price = 1000; let discount = 10; let gst = 18;
//Apply discount and then add GST using operators.
function product(){
    let price=1000;
    let discount=10;
    let gst=18;
    let finalprice= (price-((discount*100)/10)+gst);
    return finalprice
}
console.log(product());