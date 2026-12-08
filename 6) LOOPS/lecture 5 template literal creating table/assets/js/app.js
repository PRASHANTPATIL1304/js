const cl=console.log 

var tableinfo=document.getElementById('tableInfo')
cl(tableinfo,typeof tableinfo)

var player=[
 {
    fname:"prashant",
    lname:"patil",
    nickname:"parshu",
    number:10
 },
 {
    fname:"ajay",
    lname:"patil",
    nickname:"aju",
    number:21
 },
 {
    fname:"vijay",
    lname:"patil",
    nickname:"viju",
    number:18
 }

]


//cl(player[1].fname)


// for (var i=0;i<player.length;i++){
//     cl(player[i])
// }

// for (var i=0;i<player.length;i++){
//     cl(player[i].fname)
// }

var result=" "

for(var i=0;i<player.length;i++){

  result +=`<tr>
                        <td>${i+1}</td>
                        <td>${player[i].fname}</td>
                        <td>${player[i].lname}</td>
                        <td>${player[i].nickname}</td>
                        <td>${player[i].number}</td>

                    </tr>`
}

cl(result)

tableinfo.innerHTML=result