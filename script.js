const clientId = "1hh1r59gnxznlqmvk1yh0s2x774k3n";
const redirectUri = "https://izanloopez04.github.io/SorteosJesskiu/"; // Lo configuras en Twitch

const loginBtn = document.getElementById("login-btn");
const dashboard = document.getElementById("dashboard");
const participantsDiv = document.getElementById("participants");
const winnerDiv = document.getElementById("winner");

let followers = [];
let subs = [];

loginBtn.addEventListener("click", () => {
    const url = `https://id.twitch.tv/oauth2/authorize?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=token&scope=user:read:follows%20channel:read:subscriptions`;
    window.location.href = url;
});

// Suponiendo que ya tenemos access_token en URL hash
const hash = window.location.hash;
let token = null;
if(hash){
    token = new URLSearchParams(hash.substring(1)).get("access_token");
    if(token){
        loginBtn.style.display="none";
        dashboard.style.display="block";
    }
}

document.getElementById("load-followers").addEventListener("click", async () => {
    if(!token) return alert("Debes logearte");
    // Obtener followers
    const res = await fetch("https://api.twitch.tv/helix/users/follows?to_id=TU_USER_ID&first=100",{
        headers:{
            "Authorization": `Bearer ${token}`,
            "Client-Id": clientId
        }
    });
    const data = await res.json();
    followers = data.data.map(u=>u.from_name);
    participantsDiv.innerText = `Followers cargados: ${followers.length}`;
});

document.getElementById("load-subs").addEventListener("click", async () => {
    if(!token) return alert("Debes logearte");
    const res = await fetch("https://api.twitch.tv/helix/subscriptions?broadcaster_id=TU_USER_ID&first=100",{
        headers:{
            "Authorization": `Bearer ${token}`,
            "Client-Id": clientId
        }
    });
    const data = await res.json();
    subs = data.data.map(u=>u.user_name);
    participantsDiv.innerText = `Subs cargados: ${subs.length}`;
});

document.getElementById("start-giveaway").addEventListener("click", ()=>{
    const combined = [...followers, ...subs];
    if(combined.length===0) return alert("No hay participantes");
    const winner = combined[Math.floor(Math.random()*combined.length)];
    winnerDiv.innerText = `🎉 Ganador: ${winner} 🎉`;
});
