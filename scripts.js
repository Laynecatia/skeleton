const users = [
    {id:1,
        name:"Layne",
        avatar:"https://i.pravatar.cc/300?img=1",
        bio:"Desenvolvedora Front-End apaixonada por criar experiências web incríveis."
    },
    {
    id: 2,
        name: "João Santos",
        avatar: "https://i.pravatar.cc/60?img=3",
        bio: "UI/UX Designer focado em criar interfaces bonitas e funcionais."
    },
    {
    id: 3,
        name: "Maria Oliveira",
        avatar: "https://i.pravatar.cc/60?img=5",
        bio: "Desenvolvedora Full-Stack com paixão por resolver problemas complexos."
    }
];

const loadBtn = document.querySelector(".load-btn");
const cardsContainer = document.querySelector(".cards-container");

function createUser(user) {
    return `
    <div class="card">
        <img src="${user.avatar}" alt="${user.name}" class="avatar"/>
        <div class="content">
        <h2 class="name">${user.name}</h2>
        <p class="bio">${user.bio}</p>
        </div>
    </div>
    `
}

function createSkeleton() {
    return `
    
    <div class="card"> 
        <div class="skeleton skeleton-card"> </div>
        <div class="skeleton-content"> 
            <div class="skeleton skeleton-title"> </div>
            <div class="skeleton skeleton-text"> </div>
            <div class="skeleton skeleton-text short"> </div>
        </div>
    </div>
    
    `
}

function loadData() {
    loadBtn.disabled = true
    loadBtn.textContent = "Carregando...";

    cardsContainer.innerHTML = users.map(() => createSkeleton()).join("");


    setTimeout(() => {

       
        cardsContainer.innerHTML = users.map(user => createUser(user)).join("");;


          
           loadBtn.disabled = false
           loadBtn.textContent = "Recarregar";



    }, 2000);
}







loadBtn.addEventListener('click', loadData);