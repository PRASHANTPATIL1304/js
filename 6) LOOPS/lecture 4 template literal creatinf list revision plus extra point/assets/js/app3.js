const cl=console.log 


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


for (var i=0;i<player.length;i++){
    cl(player[i])
}

for (var i=0;i<player.length;i++){
    cl(player[i].fname)
}
