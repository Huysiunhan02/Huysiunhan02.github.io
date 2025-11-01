async function loadPeople() {
  const response = await fetch("data/people.json");
  const people = await response.json();

  const map = document.querySelector(".circle-map");
  const radius = 150; // khoảng cách từ trung tâm
  const total = people.length;

  people.forEach((person, i) => {
    const angle = (i / total) * 2 * Math.PI;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;

    const node = document.createElement("div");
    node.className = "node";
    node.style.transform = `translate(${x}px, ${y}px)`;

    node.innerHTML = `
    <a href="person.html?id=${person.id}">
        <img src="${person.image}" alt="${person.name}">
        <p>${person.name}</p>
    </a>
`;

    map.appendChild(node);
  });
}

loadPeople();