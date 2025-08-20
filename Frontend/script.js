
let processCount = 0;

function addProcess() {
  const container = document.getElementById('inputs');
  const div = document.createElement('div');
  div.innerHTML = `
    <label>Process ${processCount + 1}:</label>
    Arrival Time: <input type="number" name="arrival" required>
    Burst Time: <input type="number" name="burst" required>
    <br><br>
  `;
  container.appendChild(div);
  processCount++;
}

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('processForm');
  if (form) {
    form.addEventListener('submit', async function (e) {
      e.preventDefault();

      const arrivals = Array.from(document.getElementsByName('arrival')).map(input => +input.value);
      const bursts = Array.from(document.getElementsByName('burst')).map(input => +input.value);
      const quantumInput = document.getElementById('quantum');
      const quantum = quantumInput ? +quantumInput.value : undefined;

      const algorithm = document.body.getAttribute('data-algo') || 'FCFS';
      const processes = arrivals.map((_, i) => ({
        arrival: arrivals[i],
        burst: bursts[i]
      }));

      const data = { algorithm, processes };
      if (quantum !== undefined && !isNaN(quantum)) {
        data.quantum = quantum;
      }

      try {
        const result = await window.electronAPI.runScheduler(data);
        const parsed = JSON.parse(result);
        displayOutput(parsed);
      } catch (err) {
        document.getElementById('resultTable').textContent = 'Error: ' + err;
      }
    });
  }
});

function generateColor(pid) {
  const hue = (pid * 70) % 360;
  return `hsl(${hue}, 70%, 70%)`;
}

function displayOutput(jsonData) {
  const container = document.getElementById('resultTable');
  const gantt = document.getElementById('ganttChart');
  container.innerHTML = "";
  gantt.innerHTML = "";

  // Gantt Chart Label
  const label = document.createElement('h3');
  label.innerText = "Gantt Chart";
  gantt.appendChild(label);

  const chart = document.createElement('div');
  chart.style.display = 'flex';
  chart.style.justifyContent = 'center';
  chart.style.marginBottom = '20px';

   if (Array.isArray(jsonData.gantt)) {
  jsonData.gantt.forEach(entry => {
    const box = document.createElement('div');
    box.innerText = `P${entry.pid}`;
    box.title = `P${entry.pid}\nStart: ${entry.start}\nCompletion: ${entry.end}\nDuration: ${entry.duration}`;
    box.style.backgroundColor = generateColor(entry.pid);
    box.style.color = 'black';
    box.style.padding = '10px';
    box.style.margin = '2px';
    box.style.width = `${entry.duration * 20}px`;
    box.style.textAlign = 'center';
    chart.appendChild(box);
  });
}


  gantt.appendChild(chart);

// 🔽 Timeline labels below Gantt chart
const timeline = document.createElement('div');
timeline.style.display = 'flex';
timeline.style.justifyContent = 'center';
timeline.style.marginTop = '5px';

const times = jsonData.gantt.map(entry => entry.start);
times.push(jsonData.gantt[jsonData.gantt.length - 1].end);  // Add final end time

for (let i = 0; i < times.length; i++) {
  const label = document.createElement('div');
  label.innerText = `${times[i]}`;
  if (i < times.length - 1) {
    label.style.width = `${jsonData.gantt[i].duration * 20}px`;
  }
  label.style.textAlign = 'left';
  label.style.fontSize = '12px';
  timeline.appendChild(label);
}




gantt.appendChild(timeline);



  // Process Table
  const tableLabel = document.createElement('h3');
  tableLabel.innerText = "Process Table";
  container.appendChild(tableLabel);

  const table = document.createElement('table');
  const header = `
    <tr>
      <th>PID</th><th>Arrival</th><th>Burst</th><th>Start</th>
      <th>Completion</th><th>Turnaround</th><th>Waiting</th>
    </tr>`;
  table.innerHTML = header;

  jsonData.results.forEach(p => {
    const color = generateColor(p.pid);
    const row = `
      <tr style="background-color: ${color};">
        <td>${p.pid}</td>
        <td>${p.arrival}</td>
        <td>${p.burst}</td>
        <td>${p.start}</td>
        <td>${p.completion}</td>
        <td>${p.turnaround}</td>
        <td>${p.waiting}</td>
      </tr>`;
    table.innerHTML += row;
  });

  container.appendChild(table);
}
// 🌌 tsParticles background config
tsParticles.load("tsparticles", {
  background: {
    color: "#000"
  },
  particles: {
    number: {
      value: 60,
      density: {
        enable: true,
        area: 1000
      }
    },
    color: {
      value: "#ffffff"
    },
    shape: {
      type: "circle"
    },
    opacity: {
      value: 0.5
    },
    size: {
      value: 2,
      random: true
    },
    move: {
      enable: true,
      speed: 0.6,
      direction: "none",
      outModes: {
        default: "bounce"
      }
    },
    links: {
      enable: true,
      distance: 150,
      color: "#ffffff",
      opacity: 0.4,
      width: 1
    }
  },
  interactivity: {
    events: {
      onHover: {
        enable: true,
        mode: "grab"
      }
    },
    modes: {
      grab: {
        distance: 140,
        links: {
          opacity: 0.7
        }
      }
    }
  },
  fullScreen: {
    enable: false
  }
});
