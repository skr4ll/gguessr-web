import { ref, onValue } from "firebase/database";
import { db } from "./firebase";

export function listenAndShowHighscoreData() {
    const highscoresRef = ref(db, "highscore");
    
    onValue(highscoresRef, (snapshot) => {
        const data = snapshot.val();
        const app = document.querySelector<HTMLDivElement>("#hs_table")
        if (!app) return;
        app.innerHTML = "";

        const table = document.createElement("table");
        const thead = document.createElement("thead");
        const header_row = document.createElement("tr");

        ["Modus", "Spieler", "Punkte", "Datum"].forEach((title) => {
            const th = document.createElement("th");
            th.textContent = title;
            header_row.appendChild(th);
    });
        thead.appendChild(header_row);
        table.appendChild(thead);
        const tbody = document.createElement("tbody");

        if (data){
            Object.entries(data).forEach(([hs_id, hs_info]) => {
                console.log(hs_id)
                const row = document.createElement("tr");

                const mode_cell = document.createElement("td");
                
                mode_cell.textContent = (hs_info as any).mode;
                if ((hs_info as any).mode === "timed") {row.style.color = "gold"}
                
                const who_cell = document.createElement("td");
                who_cell.textContent = (hs_info as any).who;
                
                const score_cell = document.createElement("td");
                score_cell.textContent = (hs_info as any).score;
                
                const date_cell = document.createElement("td");
                date_cell.textContent = (hs_info as any).date
                

                row.appendChild(mode_cell);
                row.appendChild(who_cell);
                row.appendChild(score_cell);
                row.appendChild(date_cell);
                tbody.appendChild(row);
                
            })
        }
        table.appendChild(tbody);
        app.appendChild(table);

    });
}