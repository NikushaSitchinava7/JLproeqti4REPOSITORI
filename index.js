const cardContainer = document.querySelector(".cardContainer")
const saveInfo = JSON.parse(localStorage.getItem("saveCards")) || []
const EventName = document.getElementById("EventName")
const Organizer = document.getElementById("Organizer")
const Dates = document.getElementById("Date")
const Time = document.getElementById("Time")
const Locations = document.getElementById("Location")
const Category = document.getElementById("Category")
const Price = document.getElementById("Price")
const AvailableSeats = document.getElementById("AvailableSeats");
const Description = document.getElementById("Description");
const ImageURLo = document.getElementById("ImageURL");
const formashuashidzma = document.querySelector(".formashuashidzma");
const lightdarkbtn = document.querySelector(".lightdarkbtn");
let darklight = localStorage.getItem("darklight") || "dark";

applyTheme(darklight);

lightdarkbtn.addEventListener("click", () => {
    darklight = darklight === "dark" ? "light" : "dark";
    applyTheme(darklight);
});

function applyTheme(mode) {
    const isLight = mode === "light";

    document.querySelectorAll("input").forEach(inp => inp.classList.toggle("lightmode", isLight));
    document.querySelectorAll("select").forEach(slct => slct.classList.toggle("lightmode", isLight));
    document.querySelectorAll(".alinkbtns").forEach(btn => btn.classList.toggle("lightmode", isLight));
    document.querySelectorAll(".formacard").forEach(card => card.classList.toggle("lightmode", isLight));

    const textarea = document.querySelector("textarea");
    const header = document.querySelector("header");
    const searchIcon = document.querySelector(".fa-search");
    const forma = document.querySelector(".forma");
    const cardContainer = document.querySelector(".cardContainer");
    const logo = document.getElementById("logo");
    const ViewDiv = document.querySelector(".ViewDiv");

    if (textarea) textarea.classList.toggle("lightmode", isLight);
    if (header) header.classList.toggle("lightmode", isLight);
    if (searchIcon) searchIcon.classList.toggle("lightmode", isLight);
    if (lightdarkbtn) lightdarkbtn.classList.toggle("lightmode", isLight);
    if (forma) forma.classList.toggle("lightmode", isLight);
    if (cardContainer) cardContainer.classList.toggle("lightmode", isLight);
    if (logo) logo.classList.toggle("lightmode", isLight);
    if (ViewDiv) ViewDiv.classList.toggle("lightmode", isLight);

    document.body.classList.toggle("lightmode", isLight);
    localStorage.setItem("darklight", mode);
}

saveInfo.forEach(card=>{
    let form = document.createElement("div")
    form.classList.add("form")
    form.dataset.id=card.id

    form.innerHTML = `<div class="formacard">
        <img class="imgfix" src="https://galaxyhomeusa.com/Content/UploadImage/image-not-found-scaled.png"></img>
        <button class="favouritedv" onclick="Fav()">
            <i class="	fa fa-heart-o"></i>
        </button>
        <input type="text" placeholder="EventName..." class ="EventName inp">
        <input type="text" placeholder="Organizer..." class ="Organizer inp">
        <input type="date" placeholder="Date..." class ="Date inp">
        <input type="number" placeholder="Time..." class ="Time inp">
        <input type="text" placeholder="Location..." class ="Location inp">
        <select name="Category" class ="Category inp slct">
            <option value="none">Category</option>
            <option value="Music">Music</option>
            <option value="Sport">Sport</option>
            <option value="Education">Education</option>
            <option value="Technology">Technology</option>
            <option value="Business">Business</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Other">Other</option>
        </select>
        <input type="number" placeholder="Price..." class ="Price inp">
        <p class=" EventCaP"></p> 
        <input type="number" placeholder="Available Seats..." class ="AvailableSeats inp">
        <textarea name="Description" class ="Description inp"></textarea>
        <input type="text" placeholder="Image..." class="ImageURL inp">
        <div class="btnsDiv">
            <button class="viewBtn">View</button>
            <button class="editBtn">Edit</button>
            <button class="DeleteBtn">Delete</button>
            <button class="bookBtn">Book</button>
        </div>
    </div>`

    let imgfix = form.querySelector(".imgfix");
    let EventNameValue = form.querySelector(".EventName")
    let OrganizerValue = form.querySelector(".Organizer")
    let DateValue = form.querySelector(".Date")
    let TimeValue = form.querySelector(".Time")
    let LocationValue = form.querySelector(".Location")
    let CategoryValue = form.querySelector(".Category")
    let PriceValue = form.querySelector(".Price")
    let AvailableSeatsValue = form.querySelector(".AvailableSeats");
    let DescriptionValue = form.querySelector(".Description");
    let ImageURLValue = form.querySelector(".ImageURL");
    ImageURLValue.classList.add("hidec");
    DescriptionValue.classList.add("hidec");
    let viewBtn = form.querySelector(".viewBtn")


    EventNameValue.value = card.EventName
    OrganizerValue.value = card.Organizer
    DateValue.value = card.Date
    TimeValue.value = card.Time
    LocationValue.value = card.Location
    CategoryValue.value = card.Category
    PriceValue.value = card.Price
    AvailableSeatsValue.value = card.AvailableSeat
    DescriptionValue.value = card.Description
    ImageURLValue.value = card.ImageURL
    imgfix.src = card.ImageURL

    viewBtn.addEventListener("click", () =>{
        View(card)
    })
    
    let DeleteBtn = form.querySelector(".DeleteBtn")

    DeleteBtn.addEventListener("click", () => {

    let deleteDiv = document.createElement("div")
    deleteDiv.classList.add("deleteDiv")
    deleteDiv.innerHTML = `
        <fieldset>
        <legend>Do you want to delete this card?</legend>
        <button class="ConfirmBtn">Confirm</button>
        <button class="CancelBtn">Cancel</button>
        </fieldset>
    `

    let ConfirmBtn = deleteDiv.querySelector(".ConfirmBtn")
    let CancelBtn = deleteDiv.querySelector(".CancelBtn")

    ConfirmBtn.addEventListener("click", () => {
        let index = saveInfo.findIndex(s => s.id === card.id) 
        if (index !== -1) {
        saveInfo.splice(index, 1)
        form.remove()
        localStorage.setItem("saveCards", JSON.stringify(saveInfo))
        }
    })

    CancelBtn.addEventListener("click", () => {
        deleteDiv.remove()
    })

    form.appendChild(deleteDiv)
    })


    cardContainer.appendChild(form)
    applyTheme(darklight);
})
error("No Events Found")

function addEvent(){
    let form = document.createElement("div")
    form.classList.add("form")

    form.innerHTML = `<div class="formacard">
        <img class="imgfix" src="https://galaxyhomeusa.com/Content/UploadImage/image-not-found-scaled.png"></img>
        <button class="favouritedv" onclick="Fav()">
            <i class="	fa fa-heart-o"></i>
        </button>
        <input type="text" placeholder="EventName..." class ="EventName inp">
        <input type="text" placeholder="Organizer..." class ="Organizer inp">
        <input type="date" placeholder="Date..." class ="Date inp">
        <input type="number" placeholder="Time..." class ="Time inp">
        <input type="text" placeholder="Location..." class ="Location inp">
        <select name="Category" class ="Category inp slct">
            <option value="none">Category</option>
            <option value="Music">Music</option>
            <option value="Sport">Sport</option>
            <option value="Education">Education</option>
            <option value="Technology">Technology</option>
            <option value="Business">Business</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Other">Other</option>
        </select>
        <input type="number" placeholder="Price..." class ="Price inp">
        <p class=" EventCaP"></p> 
        <input type="number" placeholder="Available Seats..." class ="AvailableSeats inp">
        <textarea name="Description" class ="Description inp"></textarea>
        <input type="text" placeholder="Image..." class="ImageURL inp">
        <div class="btnsDiv">
            <button class="viewBtn">View</button>
            <button class="editBtn">Edit</button>
            <button class="DeleteBtn">Delete</button>
            <button class="bookBtn">Book</button>
        </div>
    </div>`

    let imgfix = form.querySelector(".imgfix");
    let EventNameValue = form.querySelector(".EventName")
    let OrganizerValue = form.querySelector(".Organizer")
    let DateValue = form.querySelector(".Date")
    let TimeValue = form.querySelector(".Time")
    let LocationValue = form.querySelector(".Location")
    let CategoryValue = form.querySelector(".Category")
    let PriceValue = form.querySelector(".Price")
    let AvailableSeatsValue = form.querySelector(".AvailableSeats");
    let DescriptionValue = form.querySelector(".Description");
    let ImageURLValue = form.querySelector(".ImageURL");
    ImageURLValue.classList.add("hidec");
    DescriptionValue.classList.add("hidec");
    let viewBtn = form.querySelector(".viewBtn")
    
    EventNameValue.value = EventName.value
    OrganizerValue.value = Organizer.value
    DateValue.value = Dates.value
    TimeValue.value = Time.value
    LocationValue.value = Locations.value
    CategoryValue.value = Category.value
    PriceValue.value = Price.value
    AvailableSeatsValue.value = AvailableSeats.value
    DescriptionValue.value = Description.value
    ImageURLValue.value = ImageURLo.value
    imgfix.src = ImageURLo.value


    let EventsObject = {
        id: Date.now(),
        EventName: EventNameValue.value,
        Organizer:OrganizerValue.value,
        Date:DateValue.value,
        Time:TimeValue.value,
        Location:LocationValue.value,
        Category:CategoryValue.value,
        Price:PriceValue.value,
        AvailableSeat:AvailableSeatsValue.value,
        Description:DescriptionValue.value,
        ImageURL:ImageURLValue.value
    }

    viewBtn.addEventListener("click", () =>{
        View(EventsObject)
    })

    let DeleteBtn = form.querySelector(".DeleteBtn")

    DeleteBtn.addEventListener("click", () => {
    
    if (form.querySelector(".deleteDiv")) return

    let deleteDiv = document.createElement("div")
    deleteDiv.classList.add("deleteDiv")
    deleteDiv.innerHTML = `
        <fieldset>
        <legend>Do you want to delete this card?</legend>
        <button class="ConfirmBtn">Confirm</button>
        <button class="CancelBtn">Cancel</button>
        </fieldset>
    `

    let ConfirmBtn = deleteDiv.querySelector(".ConfirmBtn")
    let CancelBtn = deleteDiv.querySelector(".CancelBtn")

    ConfirmBtn.addEventListener("click", () => {
        let index = saveInfo.findIndex(s => s.id === EventsObject.id) 
        if (index !== -1) {
        saveInfo.splice(index, 1)
        form.remove()
        localStorage.setItem("saveCards", JSON.stringify(saveInfo))
        }
    })

    CancelBtn.addEventListener("click", () => {
        deleteDiv.remove()
    })

    form.appendChild(deleteDiv)
    })

    saveInfo.push(EventsObject)
    localStorage.setItem("saveCards",JSON.stringify(saveInfo))
    cardContainer.appendChild(form)
    applyTheme(darklight);
}

function View(info){
    let ViewDiv = document.createElement("div")

    ViewDiv.classList.add("View")
    ViewDiv.innerHTML = `
       <div class="ViewDiv">
         <p>EventName: ${info.EventName}</p>
         <p>Organizer: ${info.Organizer}</p>
         <p>Date: ${info.Date}</p>
         <p>Time: ${info.Time}</p>
         <p>Location: ${info.Location}</p>
         <p>Category: ${info.Category}</p>
         <p>Price: ${info.Price}</p>
         <p>AvailableSeat: ${info.AvailableSeat}</p>
         <p>Description:</p>
         <p class="desctxt">${info.Description}</p>
         <button class="closeView">Close View</button>
       </div>
    `

   document.body.appendChild(ViewDiv)
   applyTheme(darklight);
   let closeView = ViewDiv.querySelector(".closeView")
   closeView.addEventListener("click", () =>{
    ViewDiv.remove()
   })
}





let alinkbtns = document.querySelectorAll(".alinkbtns");
alinkbtns.forEach(alinkbtn => {
    alinkbtn.addEventListener("click", () => {
        alinkbtns.forEach(alinkbtnz => {
        alinkbtnz.classList.remove("activeheader")
        });
        alinkbtn.classList.add("activeheader")
    })
});
function Home() {
    formashuashidzma.classList.add("formahide");
}
function AddEvent() {
    formashuashidzma.classList.remove("formahide");
}





function Search() {
     let Searchbtn=document.querySelector(".Searchbtn");

      Searchbtn.addEventListener("click",()=>{
        let SearchIn=document.querySelector(".SearchInp").value.toLowerCase();
        let formcards=document.querySelectorAll(".form");

        formcards.forEach(form=>{
                let EventNameValue = form.querySelector(".EventName").value.toLowerCase();
                let OrganizerValue = form.querySelector(".Organizer").value.toLowerCase();
                let LocationValue = form.querySelector(".Location").value.toLowerCase();
                let count=0;

                if(EventNameValue.includes(SearchIn)||OrganizerValue.includes(SearchIn)||LocationValue.includes(SearchIn)){
                    form.style.display="block"
                    count++
                }else{
                    form.style.display="none"
                }

                if(count===0){
                    let text=document.querySelector(".text")
                    text.classList.remove("hide");
                    text.innerHTML="No Events Match Your Search"

                }

        })
         
     })
    
}
Search()
function filters(){   
        let All=document.querySelector(".All");
        All.addEventListener("click",()=>{
            let forms=document.querySelectorAll(".form");
            forms.forEach(form=>{
                form.style.display="flex"
            
            })
            error("No Events Match Your Filters")
        })

        let Music=document.querySelector(".Music");
        Music.addEventListener("click",()=>{

             let forms=document.querySelectorAll(".form");
             forms.forEach(form=>{
              let CategoryValue = form.querySelector(".Category");
                 if(CategoryValue.value==="Music"){
                    form.style.display="flex"
                }else{
                    form.style.display="none"
                }
             })
          error("No Events Match Your Filters")
        })

         let Sport=document.querySelector(".Sport");
         Sport.addEventListener("click",()=>{
             let forms=document.querySelectorAll(".form");
             forms.forEach(form=>{
                
            let CategoryValue = form.querySelector(".Category");
                 if(CategoryValue.value==="Sport"){
                    form.style.display="flex"
                }else{
                    form.style.display="none"
                    
                }
             })
            error("No Events Match Your Filters")
         })

         let Education=document.querySelector(".Education");
         Education.addEventListener("click",()=>{
             let forms=document.querySelectorAll(".form");
             forms.forEach(form=>{
                 let CategoryValue = form.querySelector(".Category");
                 if(CategoryValue.value==="Education"){
                    form.style.display="flex"
                }else{
                    form.style.display="none"
                }
             })
           error("No Events Match Your Filters")
         })

         let Technology=document.querySelector(".Technology");
         Technology.addEventListener("click",()=>{
             let forms=document.querySelectorAll(".form");
             forms.forEach(form=>{
                
            let CategoryValue = form.querySelector(".Category");
                 if(CategoryValue.value==="Technology"){
                    form.style.display="flex"
                }else{
                    form.style.display="none"
                }
             })
            error("No Events Match Your Filters")
         })

         let Business=document.querySelector(".Business");
            Business.addEventListener("click",()=>{
             let forms=document.querySelectorAll(".form");
             forms.forEach(form=>{
                
            let CategoryValue = form.querySelector(".Category");
                 if(CategoryValue.value==="Business"){
                    form.style.display="flex"
                }else{
                    form.style.display="none"
                }
             })
          error("No Events Match Your Filters")
         })

         let Entertainment=document.querySelector(".Entertainment");
         Entertainment.addEventListener("click",()=>{
             let forms=document.querySelectorAll(".form");
             forms.forEach(form=>{
                
            let CategoryValue = form.querySelector(".Category");
                 if(CategoryValue.value==="Entertainment"){
                    form.style.display="flex"
                }else{
                    form.style.display="none"
                }
             })
            error("No Events Match Your Filters")
         })

         let Other=document.querySelector(".Other");
         Other.addEventListener("click",()=>{

             let forms=document.querySelectorAll(".form");
             forms.forEach(form=>{
            
            let CategoryValue = form.querySelector(".Category");
                 if(CategoryValue.value==="Other"){
                    form.style.display="flex"
                }else{
                    form.style.display="none"
                }
             })
           error("No Events Match Your Filters")
         })


          let AllPrice=document.querySelector(".AllPrice");
          AllPrice.addEventListener("click",()=>{
            let forms=document.querySelectorAll(".form");
            forms.forEach(form=>{
                form.style.display="flex"

            })
            error("No Events Match Your Filters")
          })
           

          let Free=document.querySelector(".Free")
           Free.addEventListener("click",()=>{
            let forms=document.querySelectorAll(".form");
            forms.forEach(form=>{
                let PriceValue = form.querySelector(".Price");
                if(Number(PriceValue.value)===0){
                    form.style.display="flex"
                }else{
                    form.style.display="none"
                }
            })
            error("No Events Match Your Filters")
          })

          let Under20=document.querySelector(".Under20");
          Under20.addEventListener("click",()=>{
            let forms=document.querySelectorAll(".form");
            forms.forEach(form=>{
                let PriceValue = form.querySelector(".Price");
                if(Number(PriceValue.value)<20){
                    form.style.display="flex"
                }else{
                    form.style.display="none"
                }
            })
            error("No Events Match Your Filters")
          })

          let P2050=document.querySelector(".P2050");
          P2050.addEventListener("click",()=>{
            let forms=document.querySelectorAll(".form");
            forms.forEach(form=>{
                let PriceValue = form.querySelector(".Price");
                if(Number(PriceValue.value)>=20&&Number(PriceValue.value)<50){
                    form.style.display="flex"
                }else{
                    form.style.display="none"
                }
            })
            error("No Events Match Your Filters")
          })

           let P50=document.querySelector(".P50");
          P50.addEventListener("click",()=>{
            let forms=document.querySelectorAll(".form");
            forms.forEach(form=>{
                let PriceValue = form.querySelector(".Price");
                if(Number(PriceValue.value)>=50){
                    form.style.display="flex"
                }else{
                    form.style.display="none"
                }
            })
              error("No Events Match Your Filters")
          })


          let AllEvents=document.querySelector(".AllEvents");
          AllEvents.addEventListener("click",()=>{
            let forms=document.querySelectorAll(".form");
            forms.forEach(form=>{
                form.style.display="flex"
            })      
              error("No Events Match Your Filters")
          })

          let Today=document.querySelector(".Today");
          Today.addEventListener("click",()=>{
            let forms=document.querySelectorAll(".form");
            let todayDate=new Date().toISOString().split("T")[0]
            forms.forEach(form=>{
                let DateValue = form.querySelector(".Date");
                if(DateValue.value===todayDate){
                    form.style.display="flex"
                }else{
                    form.style.display="none" 
                }
            })      
              error("No Events Match Your Filters")
          })

          
          let Week=document.querySelector(".Week");
          Week.addEventListener("click",()=>{
            let forms=document.querySelectorAll(".form");
            let today=new Date()
            forms.forEach(form=>{
                 let DateValue = form.querySelector(".Date");
                 let SecondDate=new Date(DateValue.value);

                 let minus=SecondDate-today;
                 let Days=minus/(1000*60*60*24);
                 if(Days>=0 &&Days <=7){
                    form.style.display="flex"
                 }else{
                    form.style.display="none"
                 }
            })          
              error("No Events Match Your Filters")    
          })

         let Month=document.querySelector(".Month");
          Month.addEventListener("click",()=>{
            let forms=document.querySelectorAll(".form");
            let today=new Date();
            forms.forEach(form=>{
                 let DateValue = form.querySelector(".Date");
                 let SecondDate=new Date(DateValue.value);

                 if(SecondDate.getMonth()===today.getMonth()&&
                    SecondDate.getFullYear()===today.getFullYear()){
                    form.style.display="flex"
                 }else{
                    form.style.display="none"
                 }
            })  
              error("No Events Match Your Filters")            
          })
}
filters()                   
function Sort(){
    let PLowhigh=document.querySelector(".PLow-high");
    PLowhigh.addEventListener("click",()=>{
        const cardContainer = document.querySelector(".cardContainer")
         let formcards=[...document.querySelectorAll(".form")];
            formcards.sort((a,b)=>{
                    let A=Number(a.querySelector(".Price").value);
                    let B=Number(b.querySelector(".Price").value)
                    return A-B
                })
                
            formcards.forEach(form=>{
                cardContainer.appendChild(form)
            })


    })

    let Phighlow=document.querySelector(".Phigh-low");
    Phighlow.addEventListener("click",()=>{
        const cardContainer = document.querySelector(".cardContainer")
         let formcards=[...document.querySelectorAll(".form")];
            formcards.sort((a,b)=>{
                    let A=Number(a.querySelector(".Price").value);
                    let B=Number(b.querySelector(".Price").value)
                    return B-A
                })
                
            formcards.forEach(form=>{
                cardContainer.appendChild(form)
            })
    })

    let NAZ=document.querySelector(".NA-Z")
    NAZ.addEventListener("click",()=>{
            const cardContainer = document.querySelector(".cardContainer")
            let formcards=[...document.querySelectorAll(".form")];
                formcards.sort((a,b)=>{
                        let A=a.querySelector(".EventName").value;
                        let B=b.querySelector(".EventName").value;
                        return A.localeCompare(B)
                    })
                    
                formcards.forEach(form=>{
                    cardContainer.appendChild(form)
                })
    })

    let NZA=document.querySelector(".NZ-A")
    NZA.addEventListener("click",()=>{
            const cardContainer = document.querySelector(".cardContainer")
            let formcards=[...document.querySelectorAll(".form")];
                formcards.sort((a,b)=>{
                        let A=a.querySelector(".EventName").value;
                        let B=b.querySelector(".EventName").value;
                        return B.localeCompare(A)
                    })
                    
                formcards.forEach(form=>{
                    cardContainer.appendChild(form)
                })
    })


    let SMostLeast=document.querySelector(".SMost-Least")
    SMostLeast.addEventListener("click",()=>{
        const cardContainer = document.querySelector(".cardContainer")
         let formcards=[...document.querySelectorAll(".form")];
            formcards.sort((a,b)=>{
                    let A=Number(a.querySelector(".AvailableSeats").value);
                    let B=Number(b.querySelector(".AvailableSeats").value)
                    return B-A
                })
                
            formcards.forEach(form=>{
                cardContainer.appendChild(form)
            })

    })

}
Sort()
let ResetBtn=document.querySelector(".ResetBtn");
ResetBtn.addEventListener("click",()=>{
    let forms=document.querySelectorAll(".form");
    forms.forEach(form=>{
        form.style.display="flex"
    })
      let SearchInp=document.querySelector(".SearchInp");
      SearchInp.value=""

})

function error(message) {
    const text = document.querySelector(".text");

    if (!text) return;

    const forms = document.querySelectorAll(".form");

    let visibleForms = 0;

    forms.forEach(form => {
        if (form.style.display !== "none") {
            visibleForms++;
        }
    });

    if (visibleForms === 0) {
        text.textContent = message;
        text.classList.remove("hide");
    } else {
        text.classList.add("hide");
    }
}






function EventCapacity(){
    let forms=document.querySelectorAll(".form");
    forms.forEach(form=>{
    let AvailableSeatsValue = form.querySelector(".AvailableSeats");
    let EventCaP=form.querySelector(".EventCaP");

    if(Number(AvailableSeatsValue.value)/100*100>=0&&Number(AvailableSeatsValue.value)/100*100<=50){
         EventCaP.innerHTML=`${AvailableSeatsValue.value}/100-----${Number(AvailableSeatsValue.value)/100*100}%----- Normal`
    }else if(Number(AvailableSeatsValue.value)/100*100>=51&&Number(AvailableSeatsValue.value)/100*100<=80){
         EventCaP.innerHTML=`${AvailableSeatsValue.value}/100-----${Number(AvailableSeatsValue.value)/100*100}%----- Almost Full`
    }else{
         EventCaP.innerHTML=`${AvailableSeatsValue.value}/100-----${Number(AvailableSeatsValue.value)/100*100}%----- Full`
    }
    EventCaP.style.color="white";  
    EventCaP.style.fontSize="20px"
    })
}

EventCapacity()
let BookD=document.createElement("div");
BookD.classList.add("BookDiv");

function BookBtn(){
    let bookMainBtns=document.querySelectorAll(".bookBtn");
    bookMainBtns.forEach(btn=>{
        btn.onclick=()=>{
            let formcard=btn.closest(".form");
            let sits=formcard.querySelector(".AvailableSeats");
            BookD.formcard=formcard
            let ids=formcard.dataset.id;

            BookD.innerHTML=`
            
            <button class="BookCardCloseBtn">X</button>
            <p class="question">How many seats?</p>
            <p class="quantity">Avaible Seats:${Number(sits.value)}</p>
            <p class="errorp hide"></p>
            <input type="number" class="NumBookInp">
            <button class="BookBtnDiv">Book</button> 
              `

            BookD.style.display="flex" 
            document.body.appendChild(BookD)

            let BookDelBtn=document.querySelector(".BookCardCloseBtn");
            BookDelBtn.addEventListener("click",()=>{
            BookD.style.display="none"
        })
        BookBTN()
        }
    })
}
BookBtn()
function BookBTN(){
    let BookBtnDivs=document.querySelectorAll(".BookBtnDiv");
    BookBtnDivs.forEach(btn=>{
        btn.onclick=()=>{
            let NumBookInps=BookD.querySelector(".NumBookInp");
            let NumSits=BookD.querySelector(".quantity");
            let ErrorP=BookD.querySelector(".errorp");

            let formcard=BookD.formcard;
            let sits=formcard.querySelector(".AvailableSeats");
            let ids=Number(formcard.dataset.id)
            
            let minus=Number(sits.value)-Number(NumBookInps.value);

            if(minus>=0){
               NumSits.textContent=minus
               ErrorP.classList.add("hide")
               sits.value=minus

               let index=saveInfo.findIndex(form=>form.id===ids);
               if(index!==-1){
                saveInfo[index].AvailableSeat=minus;
                localStorage.setItem("saveCards",JSON.stringify(saveInfo))
               }
            }
            
            if(minus<0){
              ErrorP.innerHTML=`Not enough seats available.`
              ErrorP.classList.remove("hide")
            }
        }
    })
}
BookBTN()





