cl=console.log


let player = [
    {
        fname: "sachin",
        lname: "tendulkar",
        email: "sachin@gmail.com",
        jerseyNo: 10
    },
    {
        fname: "Rohit",
        lname: "Sharma",
        email: "rohit@gmail.com",
        jerseyNo: 45
    },
    {
        fname: "virat",
        lname: "kohali",
        email: "virat@gmail.com",
        jerseyNo: 18
    }
];


const playerInfo=document.getElementById("playerInfo");
cl(playerInfo,typeof playerInfo)
// cl(player[0].fname)
// cl(player[2].lname)




let result = '';

player.forEach((params, i) => {

    // cl(params.fname);

    result += `<tr>
        <td>${(i + 1)}</td>
        <td>${params.fname} ${params.lname}</td>
        <td>${params.email}</td>
        <td>${params.jerseyNo}</td>
        <td>
            <button class="btn btn-sm btn-outline-primary">Edit</button>
        </td>
        <td>
            <button class="btn btn-sm btn-outline-danger">Remove</button>
        </td>
    </tr>`;

});

// cl(result);

playerInfo.innerHTML = result;
