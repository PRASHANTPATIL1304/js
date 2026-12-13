var cl=console.log

const paraInfo=document.getElementById('paraInfo')
const skillSet01=document.getElementById('skillSet01')
const skillSet02=document.getElementById('skillSet02')
const sassInfo=document.getElementById('sassInfo')
const jsInfo=document.getElementById('jsInfo')


// const getnextSibling=sassInfo.nextSibling ;  //given text=white space
// cl(getnextSibling,typeof getnextSibling)


const getnextSibling=sassInfo.nextElementSibling ;  //given element
cl(getnextSibling,typeof getnextSibling)

getnextSibling.style.color='red';


//gives next next sibling


const getNext=sassInfo.nextElementSibling.nextElementSibling;
cl(getNext)


//

const getPrevious=sassInfo.previousElementSibling;       
cl(getPrevious)

const getPreviousprevious=sassInfo.previousElementSibling.previousElementSibling;
cl(getPreviousprevious)



//const getparent=jsInfo.parentNode;
//const getparent=jsInfo.parentElement;

//const getparent=jsInfo.parentNode.parentNode;
// const getparent=jsInfo.parentElement.parentElement;
//const getparent=jsInfo.parentElement.parentElement.parentNode.parentElement;


// const getparent=jsInfo.closest('.container')
const getparent=jsInfo.closest('#section1')

cl(getparent)