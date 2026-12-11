

//getattribute,setAttribute,removechild

const loremImg=document.getElementById('loremImg');

cl(loremImg.getAttribute('src'))                  //getaattribute is method to get values
cl(loremImg.getAttribute('class')) 
cl(loremImg.getAttribute('title'))                 //not given null gives space no value
cl(loremImg.getAttribute('alt'))                    //attribute not present then give null

loremImg.setAttribute('title','hello JS')           //setattribute does not return any value so do not console it if we console undefined given but code runs

let imgSrc='https://picsum.photos/id/237/200/300'           

loremImg.setAttribute('src',imgSrc)            


const info=document.getElementById('info')            
info.remove();                                             //with info id child all elements removed



const listINfo=document.querySelector('listInfo');


const thirdSpan=document.querySelector('#listInfo span:nth-child(3)');
cl(thirdSpan)


listINfo.removeChild(thirdSpan)


