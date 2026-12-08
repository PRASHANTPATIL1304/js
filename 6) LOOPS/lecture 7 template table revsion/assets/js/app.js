const cl=console.log 

let students= [
    {
        fname: "Prashant",
        lname: "Patil",
        email: "prashant@example.com",
        contact: "9876543210"
    },
    {
        fname: "Rahul",
        lname: "Sharma",
        email: "rahul@example.com",
        contact: "9876543211"
    },
    {
        fname: "Amit",
        lname: "Verma",
        email: "amit@example.com",
        contact: "9876543212"
    },
    {
        fname: "Sneha",
        lname: "Deshmukh",
        email: "sneha@example.com",
        contact: "9876543213"
    },
    {
        fname: "Pooja",
        lname: "Jadhav",
        email: "pooja@example.com",
        contact: "9876543214"
    },
    {
        fname: "Rohit",
        lname: "Patel",
        email: "rohit@example.com",
        contact: "9876543215"
    },
    {
        fname: "Neha",
        lname: "Kulkarni",
        email: "neha@example.com",
        contact: "9876543216"
    },
    {
        fname: "Akash",
        lname: "More",
        email: "akash@example.com",
        contact: "9876543217"
    },
    {
        fname: "Snehal",
        lname: "Pawar",
        email: "snehal@example.com",
        contact: "9876543218"
    },
    {
        fname: "Vikas",
        lname: "Shinde",
        email: "vikas@example.com",
        contact: "9876543219"
    }
];

//tr is repeating element

let result=" ";

for(let i=0;i<students.length;i++){
    let std=students[i]
    //cl(std.fname)
    
    result+=`<tr class="text-center">
                            <td>${i+1}</td>
                            <td>${std.fname}</td>
                            <td>${std.lname}</td>
                            <td>${std.email}</td>
                            <td>${std.contact}</td>
                            <td class="text-center"><i class="fa-solid fa-pen-to-square fa-2x text-primary"></i></td>
                            <td class="text-center"><i class="fa-solid fa-trash fa-2x text-danger"></i></td>
 
                        </tr>
    
    `
}

const stdContainer=document.getElementById("stdContainer")
stdContainer.innerHTML=result ;