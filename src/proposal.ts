export function proposalForm(){
// Formular erstellen

const form = document.createElement("form");
const prop_form = document.querySelector<HTMLDivElement>("#proposals_form");
const headline = document.createElement("h2");
headline.textContent = "Location vorschlagen!";
prop_form?.appendChild(headline)
const break_line = document.createElement("br");

function createInputField(id: string, labelText: string, value: string) {
  const label = document.createElement("label");
  const br0 = document.createElement("br");
  const br1 = document.createElement("br");
  
  label.htmlFor = id;
  label.textContent = labelText;

  const input = document.createElement("input");
  input.type = "text";
  input.id = id;
  input.name = id;
  input.value = value;

  return [label, input, br0, br1];
}

// Beschreibung
const [desc_label, desc_input, dbr0, dbr1] = createInputField("desc", "Beschreibung:", "");
form.append(desc_label, dbr0, desc_input, dbr1);

// Breitengrad
const [lat_label, lat_input, latbr0, latbr1] = createInputField("lat", "Breitengrad:", "");
form.append(lat_label, latbr0, lat_input, latbr1);

// Längengrad
const [lon_label, lon_input, lonbr0, lonbr1] = createInputField("lon", "Längengrad:", "");
form.append(lon_label, lonbr0, lon_input, lonbr1);

// Button (mit onclick)
const button = document.createElement("button");
button.textContent = "Abschicken";
button.type = "button";
button.onclick = () => {
  console.log("Button geklickt", {
    desc: (desc_input as HTMLInputElement).value,
    lat: parseFloat((lat_input as HTMLInputElement).value),
    lon: parseFloat((lon_input as HTMLInputElement).value)
  });
};
form.append(break_line);
form.appendChild(button);

// Alles in App einfügen
prop_form?.appendChild(form);
}