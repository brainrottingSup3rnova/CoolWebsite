const API = "https://axqvoqvbfjpaamphztgd.functions.supabase.co/comuni"

let listaComuni = [];

window.onload = async () => {
    try {
        let response = await fetch(API);
        listaComuni = await response.json();
        console.log("Dati caricati:", listaComuni.length);
    } catch (e) {
        console.error("Errore nel fetch:", e);
    }
    cerca()
}

function cerca() {
    let divSchermo = document.getElementById("listaRisultati");
    let inputRicerca = document.getElementById("barra ricerca").value.toLowerCase();
    let inputRegione = document.getElementById("filtro regione").value.toLowerCase();
    let inputProvincia = document.getElementById("filtro provincia").value.toLowerCase();


    divSchermo.innerHTML = "";

    const risultatiFiltrati = listaComuni.filter(c => 
        c.nome.toLowerCase().includes(inputRicerca)
    );

    const risultatiFiltrati2 = risultatiFiltrati.filter(c => 
        c.provincia.regione.toLowerCase().includes(inputRegione)
    );

    const risultatiFiltrati3 = risultatiFiltrati2.filter(c =>
        c.provincia.nome.toLowerCase().includes(inputProvincia)
    );

    risultatiFiltrati3.forEach((c, index) => {
        let p = document.createElement("div");
        p.className = "numero-comune";
        p.innerText = `${index + 1}. ${c.nome}, ${c.provincia.nome} (${c.provincia.regione})`; 
        divSchermo.appendChild(p);
    });
}

