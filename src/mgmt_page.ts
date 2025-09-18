import { ref, onValue, remove, set } from "firebase/database";
import { db } from "./firebase";

const lan_page = document.getElementById("landing_page");
const mgmt_page = document.getElementById("mgmt_page");

export function mgmtPageLoad() {
    // Clear both pages
    lan_page!.innerHTML = "";
    mgmt_page!.innerHTML = "";

    // Create header container
    const headerContainer = document.createElement("div");
    headerContainer.style.display = "flex";
    headerContainer.style.justifyContent = "space-between";
    headerContainer.style.alignItems = "center";
    headerContainer.style.marginBottom = "20px";

    // Add headline
    const mgmt_headline = document.createElement("h1");
    mgmt_headline.textContent = "Management Seite";

    // Create logout button
    const logoutBtn = document.createElement("button");
    logoutBtn.textContent = "Logout";
    logoutBtn.style.padding = "8px 16px";
    logoutBtn.style.cursor = "pointer";

    // Add elements to header container
    headerContainer.appendChild(mgmt_headline);
    headerContainer.appendChild(logoutBtn);
    mgmt_page!.appendChild(headerContainer);

    // Create div for table if it doesn't exist
    let tableDiv = document.querySelector<HTMLDivElement>("#pl_table");
    if (!tableDiv) {
        tableDiv = document.createElement("div");
        tableDiv.id = "pl_table";
        mgmt_page!.appendChild(tableDiv);
    }
    
    showPropLocs();
}

function showPropLocs() {
    const proplocsRef = ref(db, "proplocs");
    const tableDiv = document.querySelector<HTMLDivElement>("#pl_table");

    if (!tableDiv) return;
    tableDiv.innerHTML = ""; // Clear existing table

    onValue(proplocsRef, (snapshot) => {
        const data = snapshot.val();
        const app = document.querySelector<HTMLDivElement>("#pl_table");

        if (!app) return;
        // app.innerHTML = "";

        const table = document.createElement("table");
        const thead = document.createElement("thead");
        const header_row = document.createElement("tr");

        ["Beschreibung", "Breitengrad", "Längengrad", "Aktionen"].forEach((title) => {
            const th = document.createElement("th");
            th.textContent = title;
            header_row.appendChild(th);
        });
        thead.appendChild(header_row);
        table.appendChild(thead);

        const tbody = document.createElement("tbody");

        if (data) {
            Object.entries(data).forEach(([pl_id, pl_info]) => {
                const row = document.createElement("tr");

                // Beschreibung
                const descCell = document.createElement("td");
                descCell.contentEditable = "true";
                descCell.textContent = (pl_info as any).description || "";

                // Breitengrad
                const latCell = document.createElement("td");
                latCell.contentEditable = "true";
                latCell.textContent = (pl_info as any).latitude || "";

                // Längengrad
                const lonCell = document.createElement("td");
                lonCell.contentEditable = "true";
                lonCell.textContent = (pl_info as any).longitude || "";

                // Buttons
                const actionsCell = document.createElement("td");

                const acceptBtn = document.createElement("button");
                acceptBtn.textContent = "✅";
                acceptBtn.onclick = () => {
                    const updated = {
                        description: descCell.textContent,
                        latitude: latCell.textContent,
                        longitude: lonCell.textContent
                    };
                    acceptPropLoc(pl_id, updated);
                };

                const deleteBtn = document.createElement("button");
                deleteBtn.textContent = "❌";
                deleteBtn.onclick = () => deletePropLoc(pl_id);

                const mapsBtn = document.createElement("button");
                mapsBtn.textContent = "🗺️";
                mapsBtn.onclick = () => {
                    const lat = latCell.textContent;
                    const lon = lonCell.textContent;
                    const mapsUrl = `https://maps.google.com/?q=${lat},${lon}`;
                    window.open(mapsUrl, '_blank');
                };

                actionsCell.appendChild(acceptBtn);
                actionsCell.appendChild(deleteBtn);
                actionsCell.appendChild(mapsBtn);

                row.appendChild(descCell);
                row.appendChild(latCell);
                row.appendChild(lonCell);
                row.appendChild(actionsCell);

                tbody.appendChild(row);
            });
        }

        table.appendChild(tbody);
        app.appendChild(table);
        mgmt_page?.append(app);
    });
}

/** 🔥 Löschen eines Datensatzes */
function deletePropLoc(pl_id: string) {
    const plRef = ref(db, `proplocs/${pl_id}`);
    remove(plRef)
        .then(() => {
            console.log(`Datensatz ${pl_id} gelöscht`);
            mgmtPageLoad(); // Reload entire page
        })
        .catch((err) => console.error("Fehler beim Löschen:", err));
}

/** 🔥 Akzeptieren: in locations verschieben */
function acceptPropLoc(pl_id: string, pl_info: any) {
    const locRef = ref(db, `locations/${pl_id}`);
    const plRef = ref(db, `proplocs/${pl_id}`);

    set(locRef, pl_info)
        .then(() => {
            console.log(`Datensatz ${pl_id} in locations verschoben`);
            return remove(plRef);
        })
        .then(() => {
            mgmtPageLoad(); // Reload entire page
        })
        .catch((err) => console.error("Fehler beim Verschieben:", err));
}
