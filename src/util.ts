export function createInputField(id: string, labelText: string, value: string, type: string) {
  const label = document.createElement("label");
  const br0 = document.createElement("br");
  const br1 = document.createElement("br");
  
  label.htmlFor = id;
  label.textContent = labelText;

  const input = document.createElement("input");
  input.type = type;
  input.id = id;
  input.name = id;
  input.value = value;

  return [label, input, br0, br1];
}