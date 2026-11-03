# ⚡ V-GPU: Virtual GPU Hypervisor & Autonomous Compute Engine

<p align="center">
  <img src="frontend/public/images/vgpu_cluster_3d.png" alt="V-GPU 3D Cluster Visualizer" width="850px" style="border-radius: 12px; box-shadow: 0 8px 30px rgba(0,0,0,0.4);" />
</p>

<p align="center">
  <strong>High-Performance Multi-Tenant GPU Virtualization, Hardware Slicing, and Green Compute Management Engine</strong>
</p>

<p align="center">
  <a href="#-architecture"><img src="https://img.shields.io/badge/Architecture-Distributed%20Hypervisor-blue?style=for-the-badge&logo=micro-editor" alt="Architecture" /></a>
  <a href="#-tech-stack"><img src="https://img.shields.io/badge/Backend-FastAPI%20%7C%20Python%203.11+-009688?style=for-the-badge&logo=fastapi" alt="FastAPI" /></a>
  <a href="#-tech-stack"><img src="https://img.shields.io/badge/Frontend-React%2018%20%7C%20Vite%20%7C%20Three.js-61DAFB?style=for-the-badge&logo=react" alt="React" /></a>
  <a href="#-tech-stack"><img src="https://img.shields.io/badge/Desktop-Tauri%20v2%20%7C%20Rust-FFC107?style=for-the-badge&logo=tauri" alt="Tauri" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License" /></a>
</p>

---

## 🌟 Overview

**V-GPU** is an advanced GPU virtualization hypervisor and orchestrator designed to maximize hardware utilization across artificial intelligence, machine learning, and compute-intensive workloads. 

By partitioning physical GPUs into dynamic, memory-isolated virtual slices (vGPUs), V-GPU enables concurrent multi-tenant execution, fine-grained QoS enforcement, zero-cloud private LLM assistance, and ecological impact tracking (carbon, water, and EV energy balancing).

---

## 🚀 Key Features

- **🧩 Dynamic vGPU Slicing & Isolation**: Partition physical GPU compute cores and VRAM dynamically across concurrent processes with strict memory bounds and fair-share scheduling.
- **⚡ Native Cross-Platform Desktop & Web**: Operate seamlessly via a web interface or as a high-performance native desktop application powered by **Tauri v2** (Rust + WebKit).
- **🦙 100% Offline AI Assistant (Qwen 2.5 & Ollama)**: Zero external cloud API calls. Integrated local Retrieval-Augmented Generation (RAG) over the entire codebase, technical documentation, and telemetry logs.
- **🌐 3D Interactive Tactical Data Center**: Photorealistic Three.js / WebGL visualization of GPU rack topologies, accelerator boards, blade servers, and thermal distribution.
- **🌱 Green Computing & Thermal Optimization**: Real-time water-consumption forecasting and solar/EV microgrid load balancing for data centers.
- **📊 Enterprise Telemetry Pipeline**: Built-in Prometheus metrics export and pre-provisioned Grafana dashboards tracking token consumption, temperature, memory pressure, and slice utilization.
- **🐳 Zero-Config Docker Sandbox**: Automated container lifecycle management, image compilation, and Docker clock-drift auto-synchronization for host systems.

---

## 📐 Architecture

```mermaid
flowchart TD
    subgraph ClientLayer ["Client Layer"]
        A[Tauri Desktop App / React Web UI]
        B[3D Data Center Visualizer Three.js]
        C[Local AI Chatbot Interface]
    end

    subgraph APIGateway ["API & Orchestration (FastAPI)"]
        D[WebSocket Telemetry Stream :8000]
        E[REST Control Plane & Job Dispatcher]
        F[AutoML & Benchmark Engine]
    end

    subgraph CoreEngine ["V-GPU Hypervisor Runtime"]
        G[VGPU Driver & Compute Engine]
        H[Job Scheduler & Async Queue]
        I[Resource Isolation & Memory Slicer]
        J[Tiered Cache & Storage Manager]
    end

    subgraph HardwareExecution ["Execution & Physical Layer"]
        K[Docker Containerized Worker vgpu-worker]
        L[Physical GPU Hardware / CUDA Slices]
        M[Local Ollama Qwen 2.5 LLM Engine]
    end

    subgraph Monitoring ["Observability & Metrics"]
        N[Prometheus Metrics Exporter :9090]
        O[Grafana Operational Dashboards :3000]
    end

    ClientLayer <--> APIGateway
    APIGateway <--> CoreEngine
    CoreEngine <--> HardwareExecution
    CoreEngine -.-> Monitoring
```

---

## 💻 Tech Stack

| Domain | Technologies |
| :--- | :--- |
| **Backend & Runtime** | Python 3.11+, FastAPI, Uvicorn, AsyncIO, PyTorch, NumPy, SciPy |
| **Frontend & Visualization** | React 18, Vite, Three.js, React Three Fiber, TailwindCSS, Lucide Icons |
| **Desktop Shell** | Tauri v2, Rust Toolchain (MSVC / LLVM) |
| **Containerization** | Docker, Alpine Linux, Docker Compose |
| **Local AI Engine** | Ollama, Qwen 2.5 Coder / Instruct, Hugging Face Tokenizers |
| **Telemetry & Observability** | Prometheus, Grafana, OpenTelemetry |

---

## 🏁 Quick Start

### Prerequisites
- **Python**: Version `3.11` or higher
- **Node.js**: Version `18.x` or higher (with `npm`)
- **Docker**: Docker Desktop or Docker Engine installed and active
- *(Optional)* **Ollama**: For local AI chatbot capabilities ([ollama.com](https://ollama.com))

### 1. Automated Launch (Recommended)

Clone the repository and launch the unified development stack:

```bash
# Clone repository
git clone https://github.com/chethancr13/V-GPU.git
cd V-GPU

# Launch Web Dashboard + Backend in one command
python3 vgpu_launcher.py
```

To run as a **native Desktop application** via Tauri:
```bash
python3 vgpu_launcher.py tauri
# or
npm run tauri dev
```

The startup orchestrator automatically verifies Docker status, synchronizes host-VM time drift, provisions the `vgpu-worker` image, and launches the UI.

---

### 2. Manual Step-by-Step Setup

If you prefer to configure each component individually:

#### Step 1: Python Environment & Dependencies
```bash
python3 -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -r requirements.txt
```

#### Step 2: Build Worker Image
```bash
docker build -t vgpu-worker -f vGPU-Worker.Dockerfile .
```

#### Step 3: Start FastAPI Backend
```bash
python3 main.py
```
*API Swagger Documentation is available at [http://localhost:8000/docs](http://localhost:8000/docs).*

#### Step 4: Start Frontend Development Server
```bash
cd frontend
npm install
npm run dev
```
*Open [http://localhost:5173](http://localhost:5173) in your browser.*

---

## 📊 Telemetry & Monitoring (Prometheus & Grafana)

V-GPU provides a production-grade observability stack out of the box:

```bash
# Spin up Prometheus and Grafana containers
docker-compose -f docker-compose.monitoring.yml up -d
```

- **Prometheus UI**: [http://localhost:9090](http://localhost:9090)
- **Grafana Dashboards**: [http://localhost:3000](http://localhost:3000) *(Pre-configured credentials: `admin` / `admin`)*
- **Live AI Token Monitor**:
  ```bash
  python3 scripts/monitor_ai_tokens.py
  ```

---

## 📁 Repository Structure

```text
V-GPU/
├── core/                        # Hypervisor Core & Virtualization Engine
│   ├── backup/                  # State persistence & automated backup engine
│   ├── cache/                   # Multi-tier memory and disk caching
│   ├── chatbot/                 # Ollama / Qwen 2.5 local RAG engine & vector indexer
│   ├── queue/                   # Thread-safe asynchronous job queues
│   ├── security/                # Auth, token sanitization, and security middleware
│   ├── telemetry/              # Prometheus custom metric exporters
│   ├── compute_engine.py        # Compute task execution and GPU slicing logic
│   ├── isolation.py             # Sandbox isolation enforcement
│   ├── scheduler.py             # Fair-share and priority GPU slice scheduler
│   └── vgpu_driver.py           # Virtual GPU driver abstraction layer
├── frontend/                    # Modern React 18 + Vite User Interface
│   ├── src/                     # Components, pages, 3D Canvas visualizers, state
│   ├── src-tauri/               # Rust Tauri v2 desktop application wrapper
│   └── public/                  # Static visual assets, 3D textures, and icons
├── monitoring/                  # Prometheus and Grafana provisioning definitions
├── datasets/                    # Benchmark training and inference datasets
├── scripts/                     # Platform launchers, Windows build helpers, telemetry
├── docs/                        # Formal engineering reports and system designs
├── COMMANDS.md                  # Detailed CLI reference guide
├── WINDOWS_SETUP.md             # Windows-specific native setup and PowerShell guides
├── docker-compose.monitoring.yml# Monitoring orchestration
├── Dockerfile                   # Primary container definition
├── vgpu_launcher.py             # Unified multi-platform launcher script
└── main.py                      # FastAPI server entry point
```

---

## 📖 Documentation Reference

- **[Command Cheat Sheet](COMMANDS.md)**: Full reference for CLI management, isolated execution, and container cleanup.
- **[Windows Setup Guide](WINDOWS_SETUP.md)**: Comprehensive guide for PowerShell, Ollama GPU acceleration, and Tauri on Windows.
- **[System Architecture & SDLC](docs/SYSTEM_DESIGN.md)**: Formal systems design, threat model, and virtualization mechanics.

---

## 🤝 Contributing

Contributions are what make the open-source community an incredible place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

Please review our [Contributing Guidelines](CONTRIBUTING.md) and [Security Policy](SECURITY.md) before opening issues or pull requests.

---

## 📄 License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for more information.

---

<p align="center">
  Developed by <a href="https://github.com/chethancr13"><strong>Chethan R</strong></a>
</p>
