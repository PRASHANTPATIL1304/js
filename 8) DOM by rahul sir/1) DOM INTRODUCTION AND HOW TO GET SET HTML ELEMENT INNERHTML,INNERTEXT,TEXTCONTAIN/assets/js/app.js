
var cl = console.log;

cl(document.links)
cl(document.URL)
cl(document.images)
cl(document.all)
cl(document.domain)


// Single selection method
const info1 = document.getElementById('info');



// get the HTML and text

// innerHTML
let getElement = info1.innerHTML;
cl(getElement, typeof getElement);

// innerText
let getText = info1.innerText;
cl(getText, typeof getText);

// textContent
let getText01 = info1.textContent;
cl(getText01, typeof getText01);


// const heading = document.getElementById('heading');
// cl(heading, typeof heading);
// let getHeadingText = heading.innerHTML;
// cl(getHeadingText, typeof getHeadingText);


// Set the HTML and text

// const info = document.getElementById('info');
// cl(info, typeof info);

// info.innerHTML = '<p> Hello world </p>';
// info.innerHTML = '<strong> Hello javascript </strong>';
// info.innerHTML = 'Hello Angular';

// info.innerText = '<strong> Hello javascript </strong>';
// info.innerText = 'Hello javascript';

// info.textContent = '<p> Hello world </p>';
// info.textContent = 'Hello world';


var boxinfo1=document.getElementById('box');
cl(box ,typeof box)


boxinfo1.style.height='300px' ;
boxinfo1.style.width='300px' ;
boxinfo1.style.backgroundColor='red';
