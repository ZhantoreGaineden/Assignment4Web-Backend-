let chart;

document.getElementById("analyzeBtn").addEventListener("click", loadData);

async function loadData() {
  const field = document.getElementById("field").value;
  const start = document.getElementById("start").value;
  const end = document.getElementById("end").value;

  if (!start || !end) {
    alert("Select dates");
    return;
  }

  const res = await fetch(
    `/api/measurements?field=${field}&start=${start}&end=${end}`
  );

  const data = await res.json();

  const labels = data.map(d =>
    new Date(d.timestamp).toLocaleDateString()
  );

  const values = data.map(d => d[field]);

  if (chart) chart.destroy();

  chart = new Chart(document.getElementById("chart"), {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: field,
          data: values,
          borderWidth: 2
        }
      ]
    }
  });
}