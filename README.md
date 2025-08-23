# 🚀 Process Scheduling Simulator

[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)
[![Platform](https://img.shields.io/badge/Platform-Windows%20%7C%20macOS%20%7C%20Linux-lightgrey.svg)](https://electronjs.org/)
[![Language](https://img.shields.io/badge/Language-C%2B%2B%20%7C%20JavaScript%20%7C%20HTML%20%7C%20CSS-orange.svg)](https://isocpp.org/)

A modern desktop application that simulates CPU process scheduling algorithms with an intuitive Electron-based interface and high-performance C++ backend. Perfect for students, educators, and anyone interested in understanding how operating systems manage process execution.

## ✨ Features

- 🎯 **Multiple Scheduling Algorithms**: First-Come-First-Serve (FCFS), Shortest Job First (SJF), and Round Robin (RR)
- 📊 **Interactive Gantt Charts**: Visual timeline representation of process execution
- ⚡ **Real-time Calculations**: Instant computation of turnaround time, waiting time, and completion time
- 🎨 **Modern UI/UX**: Clean, responsive interface with smooth animations
- 🔄 **Cross-platform**: Built with Electron for seamless operation on Windows, macOS, and Linux
- 📈 **Performance Metrics**: Comprehensive statistics and performance analysis

## 🏗️ Architecture

This project demonstrates a hybrid architecture combining the best of both worlds:

- **Frontend**: Modern web technologies (HTML5, CSS3, JavaScript) wrapped in Electron
- **Backend**: High-performance C++ executable for algorithm computation
- **Communication**: Secure IPC (Inter-Process Communication) between layers
- **Data Exchange**: JSON-based communication for flexibility and readability

## 📸 Screenshots

> **📝 Note**: Screenshots will be added soon to showcase the application interface. For now, you can run the application to see the interface in action.

<!-- 
**To add screenshots later:**
1. Create a `screenshots/` folder in your project root
2. Take screenshots of your application
3. Save them as: `main-interface.png`, `gantt-chart.png`, `algorithm-selection.png`
4. Uncomment the sections below
-->


<details>
<summary>🖥️ Main Interface</summary>

![Main Interface](screenshots/main-interface.png)

</details>

<details>
<summary>📊 Gantt Chart Results</summary>

![Gantt Chart](screenshots/gantt-chart.png)

</details>

<details>
<summary>⚙️ Algorithm Selection</summary>

![Algorithm Selection](screenshots/algorithm-selection.png)

</details>


## 📁 Project Structure

```
process-scheduler/
├── 📁 Backend/                 # C++ scheduling algorithms
│   ├── 📄 scheduler.cpp       # Core scheduling logic implementation
│   ├── 🚀 scheduler.exe       # Compiled executable (Windows)
│   └── 📚 json.hpp           # JSON parsing library (nlohmann/json)
├── 📁 Frontend/               # User interface components
│   ├── 🏠 index.html         # Main page with algorithm selection
│   ├── 📋 fcfs.html          # FCFS algorithm interface
│   ├── ⚡ sjf.html            # SJF algorithm interface
│   ├── 🔄 rr.html             # Round Robin algorithm interface
│   ├── 🧠 script.js           # Frontend logic and API calls
│   └── 🎨 style.css           # Styling and animations
├── 📁 output/                 # Data exchange directory
│   ├── 📥 input.json         # Input data for C++ backend
│   └── 📤 result.json        # Output results from C++ backend
├── 🚀 main.js                 # Electron main process
├── 🔒 preload.js              # Electron preload script (security)
└── 📦 package.json            # Project dependencies and scripts
```

## 🛠️ Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14.0.0 or higher)
- **npm** (comes bundled with Node.js)
- **C++ Compiler** (optional - for rebuilding the backend)

### System Requirements
- **Windows**: Windows 10 or later
- **macOS**: macOS 10.14 or later
- **Linux**: Ubuntu 18.04+ or equivalent

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/process-scheduler.git
cd process-scheduler
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run the Application
```bash
npm start
```

That's it! The application will launch and you can start simulating process scheduling algorithms.

## 🔧 Advanced Setup

### Rebuilding the C++ Backend

If you need to rebuild the backend executable (e.g., for a different platform):

#### Windows (MinGW)
```bash
cd Backend
g++ -o scheduler.exe scheduler.cpp -std=c++11
```

#### Windows (MSVC)
```bash
cd Backend
cl scheduler.cpp /Fe:scheduler.exe
```

#### macOS/Linux
```bash
cd Backend
g++ -o scheduler scheduler.cpp -std=c++11
```

## 📖 Usage Guide

### 1. **Launch the Application**
   - Run `npm start` from the project directory
   - Wait for the Electron window to open

### 2. **Select Your Algorithm**
   - **FCFS**: First-Come-First-Serve (simple, fair)
   - **SJF**: Shortest Job First (optimal waiting time)
   - **RR**: Round Robin (fair with time quantum)

### 3. **Configure Parameters**
   - Enter the number of processes
   - For Round Robin: specify quantum time
   - Click "Next" to proceed

### 4. **Input Process Details**
   - Enter arrival time and burst time for each process
   - Ensure all times are positive integers
   - Submit to run the simulation

### 5. **Analyze Results**
   - **Gantt Chart**: Visual execution timeline
   - **Process Table**: Detailed statistics for each process
   - **Performance Metrics**: Average turnaround time, waiting time, completion time

## 🔬 Algorithm Details

### First-Come-First-Serve (FCFS)
- **Principle**: Processes execute in order of arrival
- **Advantages**: Simple, fair, predictable
- **Disadvantages**: May cause convoy effect, poor response time
- **Best For**: Batch systems, simple environments

### Shortest Job First (SJF)
- **Principle**: Process with shortest burst time executes first
- **Advantages**: Minimizes average waiting time, optimal for throughput
- **Disadvantages**: Requires future knowledge, may cause starvation
- **Best For**: Systems where burst times are known

### Round Robin (RR)
- **Principle**: Each process gets a fixed time quantum
- **Advantages**: Fair, good response time, prevents starvation
- **Disadvantages**: Context switching overhead, quantum size affects performance
- **Best For**: Time-sharing systems, interactive environments

## 📊 Output Analysis

The simulator provides comprehensive output including:

- **Gantt Chart**: Visual representation of process execution order and timing
- **Process Statistics**: Individual process metrics (start time, completion time, turnaround time, waiting time)
- **Performance Summary**: Average metrics across all processes
- **Timeline Analysis**: Detailed execution flow with time markers

## 🐛 Troubleshooting

### Common Issues and Solutions

#### ❌ "Scheduler failed to run" Error
**Problem**: C++ backend executable cannot be executed
**Solution**: 
- Verify `scheduler.exe` exists in `Backend/` directory
- Check file permissions and antivirus settings
- Rebuild the executable if necessary

#### ❌ Input Validation Errors
**Problem**: Invalid process data causes simulation failure
**Solution**:
- Ensure all times are positive integers
- Check that arrival times are logical (≥ 0)
- Verify burst times are reasonable (> 0)

#### ❌ Electron App Won't Start
**Problem**: Application fails to launch
**Solution**:
- Verify Node.js version (v14+ required)
- Run `npm install` to ensure dependencies are installed
- Check for port conflicts or firewall issues

#### ❌ Performance Issues
**Problem**: Slow simulation with many processes
**Solution**:
- The C++ backend is optimized for performance
- Consider reducing process count for very large simulations
- Ensure adequate system resources

## 🤝 Contributing

We welcome contributions! Here's how you can help:

### 🐛 Report Bugs
- Use the [Issues](https://github.com/priyanshukr01/process-scheduler/issues) tab
- Provide detailed reproduction steps
- Include system information and error messages

### 💡 Suggest Features
- Open a new issue with the "enhancement" label
- Describe the feature and its benefits
- Consider implementation complexity

### 🔧 Submit Code
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Add tests if applicable
5. Commit with clear messages (`git commit -m 'Add amazing feature'`)
6. Push to your branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

### 📚 Improve Documentation
- Fix typos and clarify explanations
- Add more examples and use cases
- Translate to other languages

## 📝 License

This project is licensed under the **ISC License** - see the [LICENSE](LICENSE) file for details.

The ISC License is simple, permissive, and compatible with the MIT License.

## 👥 Authors & Contributors

- **Main Developer**: [Priyanshu Kumr](https://github.com/priyanshukr01)


## 🙏 Acknowledgments

- **[nlohmann/json](https://github.com/nlohmann/json)**: Excellent C++ JSON library
- **[Electron](https://electronjs.org/)**: Cross-platform desktop framework
- **[TSParticles](https://tsparticles.dev/)**: Beautiful background animations
- **Operating Systems Community**: For educational inspiration

## 🌟 Star History

[![Star History Chart](https://api.star-history.com/svg?repos=priyanshukr01/process-scheduler&type=Date)](https://star-history.com/#priyanshukr01/process-scheduler&Date)

## 📈 Project Statistics

![GitHub stats](https://github-readme-stats.vercel.app/api?username=priyanshukr01&show_icons=true&theme=radical)

## 🔗 Related Projects

- [CPU Scheduler Visualizer](https://github.com/example/cpu-scheduler-viz)
- [Process Management Tools](https://github.com/example/process-tools)
- [Operating System Simulators](https://github.com/example/os-simulators)

---

<div align="center">

**⭐ If this project helped you, please give it a star! ⭐**

Made with ❤️ for the OS community

[Report Bug](https://github.com/YOUR_USERNAME/process-scheduler/issues) • [Request Feature](https://github.com/YOUR_USERNAME/process-scheduler/issues) • [View Demo](https://github.com/YOUR_USERNAME/process-scheduler#-quick-start)

</div>
