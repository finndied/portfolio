export const base = '/kinotaro-assets/';
export const src = (name) => base + encodeURIComponent(name);
export const cards = [
  ['Унесённые призраками','spirited-away.glb'], ['Принцесса Мононоке','princess-mononoke.glb'], ['Декстер','dexter.glb'], ['Ганнибал','hannibal.glb'], ['Такси','taxi.glb'], ['Наследники','succession.glb'], ['Ходячие мертвецы','walking-dead.glb'], ['Пила','saw.glb'], ['Леон','leon.glb'], ['Акира','akira.glb'],
];
export const visuals = [['Декстер','Frame 19.png'],['Такси','Frame 26.png'],['Акира','Frame 18.png'],['Леон','Frame 21.png'],['Наследники','Frame 22.png'],['Унесённые призраками','Frame 23.png'],['Пила','Frame 24.png'],['Принцесса Мононоке','Frame 25.png'],['Ходячие мертвецы','Frame 27.png'],['Ганнибал','Frame 20.png']];
export const mod=(n,l)=>(n%l+l)%l;
