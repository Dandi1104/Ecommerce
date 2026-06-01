function updateStatus(){

    const now = new Date();

    document.getElementById('status').innerHTML =
    `
        Store Online <br>
        ${now.toLocaleTimeString()}
    `;
}
const searchInput = document.getElementById('search');

if(searchInput){

searchInput.addEventListener('keyup',()=>{

    const value = searchInput.value.toLowerCase();

    const cards = document.querySelectorAll('.card');

    cards.forEach(card=>{

        const title = card.innerText.toLowerCase();

        if(title.includes(value)){
            card.style.display='block';
        }else{
            card.style.display='none';
        }

    });

});

const socket = io();

socket.on('welcome',(msg)=>{

    alert(msg);

});

const socket = io();

socket.on('visitorUpdate',(count)=>{

    document.getElementById(
        'visitor-count'
    ).innerText = count;

});

}

setInterval(updateStatus,1000);

updateStatus();