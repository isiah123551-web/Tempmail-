let email = "";
let login = "";
let domain = "";

function generateMail() {
    const domains = ["1secmail.com", "1secmail.org", "1secmail.net"];
    domain = domains[Math.floor(Math.random() * domains.length)];
    login = "user" + Math.floor(Math.random() * 999999);
    email = `${login}@${domain}`;

    document.getElementById("emailBox").innerText = "Your Email: " + email;
}

async function loadInbox() {
    if (!email) return alert("Create an email first!");

    let url = `https://www.1secmail.com/api/v1/?action=getMessages&login=${login}&domain=${domain}`;
    let res = await fetch(url);
    let data = await res.json();

    let inboxList = document.getElementById("inbox");
    inboxList.innerHTML = "";

    data.forEach(msg => {
        let li = document.createElement("li");
        li.innerHTML = `From: ${msg.from} | Subject: ${msg.subject}`;
        li.onclick = () => readMessage(msg.id);
        inboxList.appendChild(li);
    });
}

async function readMessage(id) {
    let url = `https://www.1secmail.com/api/v1/?action=readMessage&login=${login}&domain=${domain}&id=${id}`;
    let res = await fetch(url);
    let msg = await res.json();

    document.getElementById("messageBox").innerText =
        `From: ${msg.from}\nSubject: ${msg.subject}\n\n${msg.textBody || msg.htmlBody}`;
}