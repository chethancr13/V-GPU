# Contributing to V-GPU

Thank you for your interest in contributing to **V-GPU**! We welcome contributions from developers, researchers, and systems engineers worldwide.

---

## 🧭 Code of Conduct

We are committed to providing a welcoming, inclusive, and harassment-free environment for all contributors. Please be respectful, constructive, and collaborative in all issues, pull requests, and discussions.

---

## 🛠️ Development Workflow

### 1. Fork & Clone
1. Fork the repository on GitHub.
2. Clone your fork locally:
   ```bash
   git clone https://github.com/<your-username>/V-GPU.git
   cd V-GPU
   ```

### 2. Set Up the Environment
- **Python**: Ensure Python 3.11+ is installed.
  ```bash
  python3 -m venv .venv
  source .venv/bin/activate  # On Windows: .venv\Scripts\activate
  pip install -r requirements.txt
  ```
- **Node.js**: Ensure Node.js 18+ is installed.
  ```bash
  cd frontend
  npm install
  cd ..
  ```
- **Docker**: Ensure Docker Desktop / daemon is active.

### 3. Create a Feature Branch
Create a descriptive branch for your work:
```bash
git checkout -b feat/dynamic-slicing-enhancement
# or
git checkout -b fix/vram-leak-cleanup
```

---

## 📝 Commit Conventions

We adhere to the [Conventional Commits](https://www.conventionalcommits.org/) specification. Clean and standardized commit messages ensure an organized project history and automated changelog generation.

### Commit Format
```text
<type>(<scope>): <short descriptive summary in imperative mood>

[optional body providing technical context and motivation]

[optional footer referencing issues, e.g., Closes #12]
```

### Supported Types
| Type | Description | Example |
| :--- | :--- | :--- |
| `feat` | Introduces a new feature or capability | `feat(driver): add dynamic memory compaction` |
| `fix` | Fixes a bug or defect | `fix(scheduler): prevent race condition on GPU slice reclaim` |
| `docs` | Documentation only changes | `docs(readme): add system architecture diagram` |
| `perf` | Code change that improves performance | `perf(cache): optimize tiered cache lookup latency` |
| `refactor` | Code restructuring without altering external behavior | `refactor(core): decouple isolation manager from scheduler` |
| `test` | Adding or updating unit/integration tests | `test(core): add test suite for memory slicing` |
| `chore` | Maintenance, dependencies, or configuration tasks | `chore(deps): update vite and tailwindcss dependencies` |

---

## 🧪 Testing & Quality Standards

Before submitting a Pull Request, ensure that:
1. **Python Formatting & Linting**: Code adheres to PEP 8.
   ```bash
   pytest
   ```
2. **Frontend Quality**: Linting checks pass cleanly without syntax errors.
   ```bash
   cd frontend && npm run lint
   ```
3. **No Unwanted Files**: Make sure `.DS_Store`, `__pycache__`, local `.db` files, and logs are not committed.

---

## 🚀 Submitting a Pull Request

1. Push your branch to your GitHub fork:
   ```bash
   git push origin feat/your-feature-name
   ```
2. Open a Pull Request against the `master` branch of `chethancr13/V-GPU`.
3. Fill out the PR template explaining:
   - What problem this PR solves.
   - The architectural or technical changes made.
   - Verification steps or test results.
