async function loadContacts() {
    const res = await fetch("/api/contacts");
    const data = await res.json();

    const container = document.getElementById("contacts");
    container.innerHTML = "";

    data.forEach(c => {
        const div = document.createElement("div");
        div.className = "contact";
        div.innerHTML = `
            <b>${c.name}</b> — ${c.phone}
            <button onclick="deleteContact(${c.id})">X</button>
        `;
        container.appendChild(div);
    });
}

async function addContact() {
    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;

    await fetch("/api/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone })
    });

    loadContacts();
}

async function deleteContact(id) {
    await fetch("/api/contacts/" + id, { method: "DELETE" });
    loadContacts();
}

loadContacts();
