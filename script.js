function submitIssue() {
  const name = document.getElementById("name").value;
  const issue = document.getElementById("issue").value;
  const location = document.getElementById("location").value;

  fetch("/report", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, issue, location })
  })
  .then(res => res.text())
  .then(alert)
  .then(loadIssues);
}

function loadIssues() {
  fetch("/issues")
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById("issueList");
      list.innerHTML = "";
      data.forEach(item => {
        list.innerHTML += `
          <li>
            <strong>${item.issue}</strong><br>
            Name: ${item.name}<br>
            Location: ${item.location}
            <button onclick="resolveIssue(${item.id})">Resolve</button>
          </li>
        `;
      });
    });
}

function resolveIssue(id) {
  fetch(/resolve/${id}, { method: "DELETE" })
    .then(() => loadIssues());
}

loadIssues();