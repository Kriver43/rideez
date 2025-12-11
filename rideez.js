const state = {
    members: [],
    transactions: [],
    fare: 20,
    seniorDiscount: 75
};

function $(id) {
    return document.getElementById(id);
}

function renderMembers() {
    let tbody = document.querySelector("#members-table tbody");
    tbody.innerHTML = "";

    state.members.forEach((m, index) => {
        tbody.innerHTML += `
            <tr data-index="${index}">
                <td>${m.name}</td>
                <td>${m.age}</td>
                <td>${m.vehicle}</td>
                <td>${m.pickup}</td>
                <td>${m.destination}</td>
                <td>${m.discount}%</td>
                <td>₱${m.balance.toFixed(2)}</td>
            </tr>`;
    });

    // CLICK HANDLER (Edit/Delete)
    document.querySelectorAll("#members-table tbody tr").forEach(row => {
        row.onclick = () => {
            let idx = Number(row.getAttribute("data-index"));
            $("selected-index").value = idx;

            let m = state.members[idx];

            $("reg-name").value = m.name;
            $("reg-age").value = m.age;
            $("reg-vehicle").value = m.vehicle;
            $("reg-pickup").value = m.pickup;
            $("reg-destination").value = m.destination;
        };
    });
}

function renderTransactions() {
    let tbody = document.querySelector("#tx-table tbody");
    tbody.innerHTML = "";

    state.transactions.slice().reverse().forEach(t => {
        tbody.innerHTML += `
            <tr>
                <td>${t.member}</td>
                <td>${t.action}</td>
                <td>${t.amount}</td>
            </tr>`;
    });
}


$("btn-register").onclick = () => {
    let name = $("reg-name").value.trim();
    let age = Number($("reg-age").value);
    let vehicle = $("reg-vehicle").value;
    let pickup = $("reg-pickup").value.trim();
    let destination = $("reg-destination").value.trim();

    if (!name || !age || !pickup || !destination) {
        alert("Please complete all fields.");
        return;
    }

    // DISCOUNT LOGIC
    let discount = age >= 60 ? state.seniorDiscount : 0;
    let balance = state.fare * (1 - discount / 100);

    const member = { 
        name, age, vehicle, pickup, destination,
        discount, balance
    };

    state.members.push(member);

    state.transactions.push({
        member: name,
        action: "Registered",
        amount: "₱" + balance.toFixed(2)
    });

    renderMembers();
    renderTransactions();

    $("reg-name").value = "";
    $("reg-age").value = "";
    $("reg-pickup").value = "";
    $("reg-destination").value = "";
};


$("btn-edit").onclick = () => {
    let idx = Number($("selected-index").value);
    if (idx < 0) {
        alert("Please select a member first.");
        return;
    }

    let name = $("reg-name").value.trim();
    let age = Number($("reg-age").value);
    let vehicle = $("reg-vehicle").value;
    let pickup = $("reg-pickup").value.trim();
    let destination = $("reg-destination").value.trim();

    if (!name || !age || !pickup || !destination) {
        alert("Please complete all fields.");
        return;
    }

    let discount = age >= 60 ? state.seniorDiscount : 0;
    let balance = state.fare * (1 - discount / 100);

    state.members[idx] = { 
        name, age, vehicle, pickup, destination,
        discount, balance
    };

    state.transactions.push({
        member: name,
        action: "Updated",
        amount: "₱" + balance.toFixed(2)
    });

    $("selected-index").value = -1;

    renderMembers();
    renderTransactions();
};


$("btn-delete").onclick = () => {
    let idx = Number($("selected-index").value);

    if (idx < 0) {
        alert("Please select a member first.");
        return;
    }

    let removed = state.members.splice(idx, 1)[0];

    state.transactions.push({
        member: removed.name,
        action: "Deleted",
        amount: "₱0.00"
    });

    $("selected-index").value = -1;

    $("reg-name").value = "";
    $("reg-age").value = "";
    $("reg-passengers").value = "";
    $("reg-pickup").value = "";
    $("reg-destination").value = "";

    renderMembers();
    renderTransactions();
};
