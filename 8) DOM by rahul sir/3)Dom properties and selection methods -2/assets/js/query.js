const cl=console.log

//document.querySelector('p')
//single selection method
//it return document object


const ListItem=document.querySelector('.list-group');                   //select the first occurance 
cl(ListItem,typeof ListItem)                                            //docuement object

ListItem.style.border='2px solid red';


 
const jsInfo=[...document.getElementsByClassName('jsInfo')]                  //htmlcollection to array    
cl(jsInfo,typeof jsInfo)                                                //htmlCOllection

//jsInfo.style.color='red'                                            //error :style is a property of dom not htmlcollection convert into dom then apply it 

jsInfo.forEach((params)=>{
    params.style.color='red'
})


// const jsInfo01=document.querySelector('.jsInfo')    //for class
// const jsInfo01=document.querySelector('#jsInfo')   //for id
const jsInfo01=document.querySelector('li')


jsInfo01.style.color='blue'
jsInfo01.style.color='violet'


const jsInfo02=document.querySelector('.list-group-item:nth-child(3)')
cl(jsInfo02,typeof jsInfo02)

jsInfo02.classList.add('bg-primary')

const expressJs=document.querySelector('.skillSet02 li:nth-child(3)')
cl(expressJs)

expressJs.style.backgroundColor='red'
expressJs.style.color='#fff'