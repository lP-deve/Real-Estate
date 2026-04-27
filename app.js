const obj = [
    {
        img: "imgs/map.svg",
        title: "Expert Guidance",
        text: "Benefit from our team's seasoned expertise for a smooth buying experience"
    },
    {
        img: "imgs/person.svg",
        title: "Personalized Service",
        text: " Our services adapt to your unique needs, making your journey stress-free"
    },
    {
        img: "imgs/document.svg",
        title: "Transparent Process",
        text: " Stay informed with our clear and honest approach to buying your home"
    },
    {
        img: "imgs/handshake.svg",
        title: "Exceptional Support",
        text: " Providing peace of mind with our responsive and attentive customer service"
    },



]

let cont = document.querySelector(".container")
class Residences {
    constructor(img, icon, title, icon2, rooms, icon3, width, price) {


        this.img = img
        this.icon = icon
        this.title = title
        this.icon2 = icon2
        this.rooms = rooms
        this.icon3 = icon3
        this.width = width
        this.price = price
    }

}
let popResidences = new Residences("imgs/home3.png", "imgs/location.svg", "San Francisco, California", "imgs/rooms.svg", "4 Rooms", "imgs/size.svg", "3,500 sq ft", "$2,500,000")
let popResidences2 = new Residences("imgs/grup.png", "imgs/location.svg", "Beverly Hills, California", "imgs/rooms.svg", "3 Rooms", "imgs/size.svg", "1,500 sq ft", "$850,000")
let popResidences3 = new Residences("imgs/grup2.png", "imgs/location.svg", "Palo Alto, California", "imgs/rooms.svg", "6 Rooms", "imgs/size.svg", "4,000 sq ft", "$3,700,000")
console.log(popResidences)

let arr = [popResidences, popResidences2, popResidences3]
arr.forEach(residence => {
    cont.innerHTML += `<div class="cards">

<img class="mainImg" src=${residence.img}>
<div class="textBox">
<div class="twoItem">
<img src=${residence.icon}>
<h3>${residence.title}</h3>
</div>
<div class="align"> 
<div class="div1">
<img src=${residence.icon2}> 
<p>${residence.rooms}</p>
</div>
<div class="div2"><img src=${residence.icon3}> <p>${residence.width}</p></div>
</div>
<div class="aign2"><button>Sing up</button> <p>${residence.price}</p> </div></div>

</div>`
})


let cardContainer = document.querySelector(".cardContainer")

const cards = [

    {
        img: "imgs/g15.png",
        profile: "imgs/p1.png",
        name: "Sarah Nguyen",
        location: "San Francisco",
        star: "imgs/star.svg",
        numb: 5.0,
        info: "Dwello truly cares about their clients. They listened to my needs and preferences and helped me find the perfect home in the Bay Area. Their professionalism and attention to detail are unmatched.",

    },
    {
        img: "imgs/g16.png",
        profile: "imgs/c2.svg",
        name: "Emily Johnson",
        location: "Los Angeles",
        star: "imgs/star.svg",
        numb: 5.0,
        info: "Dwello made my dream of owning a home a reality! Their team provided exceptional support and guided me through every step of the process. I couldn't be happier with my new home!"

    },
    {
        img: "imgs/g17.png",
        profile: "imgs/f3.svg",
        name: "Michael Rodriguez",
        location: "San Diego",
        star: "imgs/star.svg",
        numb: 4.5,
        info: "I had a fantastic experience working with Dwello. Their expertise and personalized service exceeded my expectations. I found my dream home quickly and smoothly. Highly recommended!",

    }
]

let content = document.querySelector(".content")

obj.forEach(item => {
    content.innerHTML += `<div class="box">
     <div class="bgImg"><img src=${item.img}></div>
     <h5>${item.title}</h5>
     <p>${item.text}</p>
    </div>`
})


cards.forEach(item=>{

cardContainer.innerHTML += `<div class="CardBox">
<img class="MImg" src=${item.img}>
<div class="profile">
   <div><img src=${item.profile}><div class="titles"><p>${item.name}</p><p>${item.location}</p></div></div><div class="bgstar"><img src=${item.star}> <p>${item.numb}</p></div>
</div>
<p>${item.info}</p>
</div>`
})







