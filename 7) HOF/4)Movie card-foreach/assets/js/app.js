const cl=console.log

const cardArray=[

    {
        title:'javascript',
        content:"Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ducimus velit nostrum quod animi distinctio deserunt illum eaque atque quas, quis impedit nemo officiis eligendi provident porro fugiat voluptas aperiamquaerat!"
    },
    {
        title:'css',
        content:"Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ducimus velit nostrum quod animi distinctio deserunt illum eaque atque quas, quis impedit nemo officiis eligendi provident porro fugiat voluptas aperiamquaerat!"
    },
    {
        title:'html',
        content:"Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ducimus velit nostrum quod animi distinctio deserunt illum eaque atque quas, quis impedit nemo officiis eligendi provident porro fugiat voluptas aperiamquaerat!"
    }
]

const cardInfo=document.getElementById("cardInfo")
cl(cardInfo,typeof cardInfo)

let result=" "

cardArray.forEach((params) => {
    
    result+=`<div class="col-6 offset-3 mb-5">
                <div class="card">
                    <div class="card-header">
                        <h2>
                            ${params.title}
                        </h2>
                    </div>
                    <div class="card-body">
                        ${params.content}
                    </div>
                    <div class="card-footer d-flex justify-content-between">
                        <button class="btn btn-sm btn-outline-info">Edit</button>
                          <button class="btn btn-sm btn-outline-danger">remove</button>
                    </div>
                </div>
             </div>`
})

cardInfo.innerHTML=result