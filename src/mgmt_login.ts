import { createInputField } from "./util";
import { get, ref, onValue } from "firebase/database";
import { db } from "./firebase";
import { mgmtPageLoad } from "./mgmt_page";


export function mgmtForm(){
// Formular erstellen
const form = document.createElement("form");
const mgmt_form = document.querySelector<HTMLDivElement>("#mgmt_form");
const headline = document.createElement("h2");
headline.textContent = "Management Login";
mgmt_form?.appendChild(headline)
const break_line = document.createElement("br");

// https://maps.google.com/?q=<lat>,<lng>
// Name
const [desc_label, user_name, dbr0, dbr1] = createInputField("user", "User:", 
    "", "text");
form.append(desc_label, dbr0, user_name, dbr1);

// Passwort
const [lat_label, pw, latbr0, latbr1] = createInputField("pw", "Passwort:", 
    "", "password");

form.append(lat_label, latbr0, pw, latbr1);

// Button (mit onclick)
const button = document.createElement("button");
button.textContent = "Login";
button.type = "button";

button.onclick = async () => {
    const user_entered = (user_name as HTMLInputElement).value;
    const pw_entered = (pw as HTMLInputElement).value;

    if (await checkCredentials(user_entered, pw_entered)) {
        mgmtPageLoad();
    } else {
        wrongCredentials();
    }
};
form.append(break_line);
form.appendChild(button);

// Alles in App einfügen
mgmt_form?.appendChild(form);
}

async function checkCredentials(u: string, p: string): Promise<boolean> {
    const usersRef = ref(db, "users");
    const snapshot = await get(usersRef);
    if (snapshot.exists()) {
        const data = snapshot.val();
        for (const [id, user_fields] of Object.entries(data)) {
            console.log("HALOOOOO " + (user_fields as any).name)
            console.log("WER U? " + u)
            
            console.log("HALOOOOO " + (user_fields as any).pw)
             console.log("WER P? " + p)
            if (u == (user_fields as any).name && p == (user_fields as any).pw) {
                console.log("CHECK")
                return true;
            }
        }
    }
    return false;
}


function wrongCredentials() {
    const err = document.querySelector<HTMLDivElement>("#err");
    if (err?.hasChildNodes) err.replaceChildren(); 
    const err_p = document.createElement("p");
    err_p.textContent = "Falsche Daten!";
    err?.appendChild(err_p);

}