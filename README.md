# 🐧 Linux + Docker Learning Journal

Author: 🙋 [Jagadeesh C](https://www.linkedin.com/in/jagadeesh-c-2a3a9423/)

### A practical learning path on MacBook M1

> **Purpose:** Learn Linux and Docker by doing—not memorising commands in isolation.
> **Practice environment:** MacBook M1 · Docker Desktop · Official Debian container
> **Current stage:** Week 1 · Day 1 — Linux filesystem and basic commands

---

## 🗺️ Our learning journey at a glance

```text
          💻 MacBook M1 (macOS)
                   │
                   ▼
          🐳 Docker Desktop
       (runs Linux containers)
                   │
                   ▼
       🐧 Debian 12 container
             debian-lab
                   │
          ┌────────┴────────┐
          ▼                 ▼
     📁 Learn Linux     📦 Learn Docker
   files, users,       images, containers,
   processes, network  volumes, ports, builds
          │                 │
          └────────┬────────┘
                   ▼
        🧪 Run Playwright tests
          in a Linux container
```

### 🧠 One-minute memory aid

- **Image = recipe/template** 🧾
- **Container = running instance** 📦
- **Terminal = where you type commands** ⌨️
- **Shell = program that reads and runs your commands** 🐚
- **`/` = root of the Linux filesystem** 🌳
- **`root` = administrator account** 🔑

---

## ✅ 1. Setup and progress so far

### Environment checklist

- [x] MacBook M1 is the learning machine.
- [x] Docker command line is working.
- [x] Debian image is downloaded and a container has been created.
- [x] Container name: `debian-lab`
- [x] Debian version confirmed: **Debian GNU/Linux 12 (Bookworm)**
- [x] Entered the container as `root`.
- [ ] Complete the Day 1 filesystem assignment.
- [ ] Complete the Day 1 knowledge quiz.
- [ ] Start Day 2 only after reviewing Day 1.

### Verified output

Commands run inside the container:

```bash
cat /etc/os-release && whoami && pwd
```

Key results:

```text
PRETTY_NAME="Debian GNU/Linux 12 (bookworm)"
root
/
```

**What this tells us:** Debian is running, the current user is `root`, and the current directory is `/`.

### Understand the prompt

Example:

```text
root@39413dcc2747:/#
```

| Part           | Meaning                                    |
| -------------- | ------------------------------------------ |
| `root`         | Current user                               |
| `39413dcc2747` | Container hostname (often based on its ID) |
| `/`            | Current directory                          |
| `#`            | Conventional prompt for the root user      |

⚠️ **Safety note:** The `root` user has extensive privileges. Practise carefully, especially with deletion commands and system changes.

---

## 📅 2. Four-week roadmap

The plan is flexible. Aim for **30–45 minutes per day**, with practice and revision.

### Week 1 — Linux essentials 🧱

| Day   | Topic                     | What you will practise                                                |
| ----- | ------------------------- | --------------------------------------------------------------------- |
| **1** | Terminal and filesystem   | `pwd`, `ls`, `cd`, `mkdir`, `touch`, `cp`, `mv`, `rm`                 |
| **2** | Files and text            | `cat`, `less`, `head`, `tail`, `grep`, `find`, pipes, redirection     |
| **3** | Users and permissions     | `whoami`, `id`, `chmod`, `chown`, users, groups, `sudo`               |
| **4** | Processes and resources   | `ps`, `top`, `kill`, `df`, `du`, `free`                               |
| **5** | Networking                | `ip`, `ping`, `curl`, DNS, ports, `ss`                                |
| **6** | Packages and Bash         | `apt`, environment variables, shell variables, simple scripts         |
| **7** | Revision and mini-project | Build a workspace, manage files, inspect output, complete a challenge |

### Week 2 — Linux administration 🛠️

- Understand processes, signals, users and permissions more deeply.
- Explore logs, disk usage, memory and networking.
- Learn package installation and basic troubleshooting.
- Practise Bash variables, conditions, loops and scripts.

### Week 3 — Docker fundamentals 🐳

- Images vs. containers.
- Container lifecycle and interactive shells.
- Port mapping and container networking.
- Volumes and persistent data.
- Writing a `Dockerfile`, building an image and running it.
- Container logs, environment variables and cleanup.

### Week 4 — Practical QA automation project 🧪

- Prepare a small Playwright test project.
- Create a Docker image for the test suite.
- Run tests in a Linux container.
- Save test reports and understand exit codes.
- Learn how this workflow fits into CI/CD.

**Longer-term direction:** Linux + Docker → CI/CD → cloud and infrastructure → reliable test automation and platform engineering.

---

## 📍 3. Current lesson — Day 1: Filesystem basics

### The key idea

Linux stores files and folders in one directory tree that starts at `/`.

```text
/                     🌳 Filesystem root
├── root/             🏠 root user's home directory
├── home/             👥 regular users' home directories
├── etc/              ⚙️ configuration
├── var/              📜 logs and changing data
├── tmp/              🧹 temporary files
├── usr/              🧰 many programs and libraries
├── proc/             🔎 process/kernel information
└── dev/              🔌 device interfaces
```

> This is a simplified guide. A real system may have additional directories, and some paths can be symbolic links.

### Eight commands to remember

| Command | Memory cue         | What it does                    |
| ------- | ------------------ | ------------------------------- |
| `pwd`   | 📍 Where am I?     | Prints current directory        |
| `ls`    | 👀 Look            | Lists directory contents        |
| `cd`    | 🚶 Change          | Changes directory               |
| `mkdir` | 🏗️ Make directory | Creates a directory             |
| `touch` | 📄 Make file       | Creates an empty file if absent |
| `cp`    | 🖨️ Copy           | Copies files                    |
| `mv`    | 🚚 Move            | Moves or renames files          |
| `rm`    | 🗑️ Remove         | Deletes files                   |

Useful variations:

```bash
ls -la       # Detailed listing, including hidden entries
cd ..        # Go to the parent directory
mkdir -p a/b # Create parent directories as needed
```

⚠️ `rm` does not normally move files to a Trash folder. Verify the target before deleting.

---

## 🧪 4. Day 1 hands-on assignment

Run the following commands **inside the Debian container**, not in the macOS terminal:

```bash
cd /root
mkdir -p linux-course/day01
cd /root/linux-course/day01

mkdir documents logs scripts

touch documents/profile.txt
touch logs/application.log
touch scripts/hello.sh

echo "Linux learner" > documents/profile.txt
echo "Application started" > logs/application.log

cp documents/profile.txt documents/profile-backup.txt
mv documents/profile-backup.txt documents/profile-copy.txt

echo "=== Current directory ==="
pwd

echo "=== Project structure ==="
ls -R /root/linux-course/day01

echo "=== Profile contents ==="
cat documents/profile.txt
```

### Expected result

```text
day01/
├── documents/
│   ├── profile.txt
│   └── profile-copy.txt
├── logs/
│   └── application.log
└── scripts/
    └── hello.sh
```

The file `documents/profile.txt` should contain:

```text
Linux learner
```

### What you practised

- 🏗️ Create folders with `mkdir`.
- 📄 Create files with `touch`.
- ✍️ Write text with `echo` and `>`.
- 📋 Copy with `cp`.
- 🚚 Rename with `mv`.
- 🔍 Inspect folders with `ls -R`.
- 📖 Read a file with `cat`.

### Tiny memory trick

**Make → Fill → Copy → Rename → Inspect**

`mkdir` → `echo` → `cp` → `mv` → `ls`

---

## 🧠 5. Day 1 knowledge check

Try to answer these without looking at the lesson.

1. Which command prints your current directory?
2. What does `cd ..` do?
3. What does `cp file.txt backup.txt` do?
4. Where are many Linux configuration files stored?
5. What does `/` represent?
6. Why should you be careful when using `rm` as `root`?

<details>
<summary><strong>Show answers after attempting</strong></summary>

1. `pwd`
2. Moves to the parent directory.
3. Copies `file.txt` to `backup.txt`.
4. `/etc`
5. The root of the Linux filesystem tree.
6. `root` has broad privileges, and `rm` normally deletes without using a Trash folder.

</details>

---

## 🔁 6. Keep the learning container safe and reusable

### From inside Debian

```bash
exit
```

This exits the shell. If it is the container's main process, the container stops.

### From the macOS Terminal

```bash
docker ps -a
docker start -ai debian-lab
```

This lists containers, then starts and attaches to the existing lab.

If the container is already running and you want another shell, use a separate macOS Terminal tab/window:

```bash
docker exec -it debian-lab bash
```

### Useful Docker commands

| Command                           | Purpose                                   |
| --------------------------------- | ----------------------------------------- |
| `docker ps`                       | List running containers                   |
| `docker ps -a`                    | List all containers                       |
| `docker images`                   | List local images                         |
| `docker logs debian-lab`          | Show container logs                       |
| `docker stop debian-lab`          | Stop the container                        |
| `docker start -ai debian-lab`     | Start and attach to it                    |
| `docker exec -it debian-lab bash` | Open another shell in a running container |

⚠️ **Persistence reminder:** Files in a container's writable layer normally survive a stop/start, but they are lost if the container is removed. Later, we'll learn Docker volumes for more durable storage. Avoid `docker rm debian-lab` while you want to keep this lab.

---

## 📝 7. Progress tracker

Update this checklist as lessons are completed.

### Week 1

- [x] Environment setup and Debian verification
- [ ] Day 1 — Filesystem and basic commands
- [ ] Day 1 — Hands-on assignment completed
- [ ] Day 1 — Knowledge check passed
- [ ] Day 2 — Files, search, pipes and redirection
- [ ] Day 3 — Users and permissions
- [ ] Day 4 — Processes and system resources
- [ ] Day 5 — Networking
- [ ] Day 6 — Packages and Bash basics
- [ ] Day 7 — Revision and mini-project

### Learning notes

Use this space to record confusing commands, errors, and useful discoveries.

- **Commands I want to revise:**
- **Errors I encountered:**
- **New concepts I understood:**
- **Questions for the next session:**

---

## 🎯 Our next step

**Finish Day 1 before starting Day 2.**

1. Run the hands-on assignment.
2. Check that the directory structure matches the expected result.
3. Attempt the six review questions.
4. Share your output or any errors in our chat.

Next lesson: **Day 2 — Read, search and process files using `cat`, `less`, `head`, `tail`, `grep`, `find`, pipes (`|`) and redirection (`>` / `>>`).**

> 🌱 **Learning principle:** Practise a command, explain it in your own words, then use it in a small task. Understanding beats memorisation.

---

# 🚀 Extended practical course — Weeks 2, 3 and 4

> **How to use this section:** Work through the lessons in order. Run commands in the environment specified in each lesson. The examples use a fictional QA application so you can connect Linux and Docker concepts to real work.
> 
> **Important progress rule:** These are lessons and exercises, not automatically completed milestones. Tick a task only after you have run it and checked the result.

## 🧭 Environment reminder

There are two terminals/environments to distinguish:

- **Mac terminal** 💻 — commands such as `docker ps`, `docker build`, and `docker run`.
- **Debian container shell** 🐧 — Linux commands such as `grep`, `chmod`, `ps`, and `apt`.

To enter the existing lab from your Mac terminal:

```bash
docker start -ai debian-lab
```

If it is already running and you need another shell, open another Mac Terminal tab and run:

```bash
docker exec -it debian-lab bash
```

If you are unsure which environment you're in, run `uname -s` and `pwd`. Inside Debian, `uname -s` should report `Linux`.

---

# 🛠️ Week 2 — Linux administration and troubleshooting

## Day 1 recap — Processes

### Real-life example

A Playwright run seems stuck. Before stopping anything, inspect the processes and identify the correct PID.

```bash
ps aux
ps -ef
sleep 300 &
jobs
ps aux | grep '[s]leep 300'
```

Stop only the `sleep` process you created, using its actual PID:

```bash
kill <PID>
```

`kill` normally sends a graceful termination signal (`SIGTERM`). Avoid `kill -9` unless necessary and understood.

**Remember:** `ps` = process snapshot; `top` = live process monitor; PID = process ID.

## Day 2 — Logs and text troubleshooting 📜

### Why logs matter

When a test fails, the error may be recorded in an application log, a test report, or the container's standard output. Logs help answer: *What happened, when did it happen, and what failed first?*

### Create a sample application log

Inside Debian:

```bash
mkdir -p /root/linux-course/week2/logs
cat > /root/linux-course/week2/logs/application.log <<'EOF'
2026-10-25 09:00:00 INFO Application started
2026-10-25 09:00:02 INFO Configuration loaded
2026-10-25 09:00:04 WARN Retry attempt 1
2026-10-25 09:00:05 ERROR Database connection failed
2026-10-25 09:00:06 INFO Retry scheduled
2026-10-25 09:00:10 ERROR Request timed out
EOF
```

### Read and search the log

```bash
cat /root/linux-course/week2/logs/application.log
less /root/linux-course/week2/logs/application.log
head -n 3 /root/linux-course/week2/logs/application.log
tail -n 3 /root/linux-course/week2/logs/application.log
grep 'ERROR' /root/linux-course/week2/logs/application.log
grep -n 'ERROR' /root/linux-course/week2/logs/application.log
grep -i 'error' /root/linux-course/week2/logs/application.log
```

- `cat` prints a file.
- `less` lets you page through a longer file; press `q` to quit.
- `head` shows the beginning; `tail` shows the end.
- `grep` searches for matching lines.
- `-n` shows line numbers; `-i` ignores case.

### Follow a live log

In a first shell, run:

```bash
tail -f /root/linux-course/week2/logs/application.log
```

In a second shell into the same running container, append a line:

```bash
echo "$(date '+%F %T') ERROR Simulated test failure" >> /root/linux-course/week2/logs/application.log
```

Watch the first terminal update, then press `Ctrl+C` to stop following the log.

### Pipes and redirection

```bash
grep 'ERROR' /root/linux-course/week2/logs/application.log > /root/linux-course/week2/logs/errors.txt
cat /root/linux-course/week2/logs/errors.txt
grep 'WARN' /root/linux-course/week2/logs/application.log >> /root/linux-course/week2/logs/errors.txt
```

- `>` writes output to a file, replacing its previous contents.
- `>>` appends output.
- `|` passes one command's output into another command.

Example:

```bash
cat /root/linux-course/week2/logs/application.log | grep -i error
```

For simple searching, `grep file` is often enough; the pipe example is useful to learn how commands connect.

### Find files

```bash
find /root/linux-course -type f
find /root/linux-course -type f -name '*.log'
find /root/linux-course -type f -name '*.txt'
```

**Real-life QA scenario:** A CI run generated many logs. Use `find` to locate them and `grep -n 'ERROR'` to find likely failure points.

### Day 2 challenge

1. Find every `.log` file under `/root/linux-course`.

2. Display only its `ERROR` lines.

3. Save those lines to `errors.txt`.

4. Append any `WARN` lines without deleting the errors already saved.
- [ ] Day 2 logs and search practice completed

## Day 3 — Users and file permissions 🔐

### Why permissions matter

A script may work when you run it manually but fail in CI because the execution permission is missing, or because the CI user cannot read a file.

Linux permissions are commonly shown as:

```text
-rwxr-xr--
```

The first character indicates the type (`-` for a regular file). The remaining permissions are grouped as:

```text
owner     group     others
rwx       r-x       r--
```

- `r` = read
- `w` = write
- `x` = execute (for directories, it also allows traversal)

### Inspect users and permissions

```bash
whoami
id
ls -l /root/linux-course/week2/logs
```

### Practise executable scripts

```bash
mkdir -p /root/linux-course/week2/scripts
cat > /root/linux-course/week2/scripts/hello.sh <<'EOF'
#!/bin/sh
echo "Hello from a Linux script"
EOF

ls -l /root/linux-course/week2/scripts/hello.sh
chmod +x /root/linux-course/week2/scripts/hello.sh
ls -l /root/linux-course/week2/scripts/hello.sh
/root/linux-course/week2/scripts/hello.sh
```

The `chmod +x` command adds execute permission. The `#!/bin/sh` first line tells the system which interpreter should run the script.

### Numeric permissions

```bash
chmod 640 /root/linux-course/week2/logs/application.log
ls -l /root/linux-course/week2/logs/application.log
```

Memory cue: `4 = read`, `2 = write`, `1 = execute`. Add values per permission group: `6 = read + write`, `5 = read + execute`, `0 = no permissions`.

`640` means owner `rw-`, group `r--`, others `---`.

### Users and `sudo`

- `whoami` tells you the current account.
- `id` shows the user and group IDs.
- `chown` changes ownership; use it only when you understand the target.
- `sudo` runs a command with elevated privileges if configured.

This learning container runs as `root`, so `sudo` is usually unnecessary here. In production, prefer a least-privilege account and avoid running applications as root where practical.

### Day 3 challenge

Create `run-check.sh`, add a shebang and one `echo` statement, make it executable, and run it directly.

- [ ] Day 3 users and permissions practice completed

## Day 4 — Processes, disk and memory 📊

### Real-life example

A test container exits unexpectedly or runs slowly. Check whether a process is alive and whether the filesystem is full.

```bash
ps aux
top
df -h
du -sh /root/linux-course
free -h
```

- `df -h` shows filesystem space and usage.
- `du -sh PATH` estimates the size of a directory.
- `free -h` shows memory information visible in the environment.
- `top` provides a live process view; press `q` to exit.

Container resource reporting can differ from the full Mac's resource view because Docker Desktop uses a Linux VM.

### Exit codes

```bash
true
echo $?
false
echo $?
```

`$?` is the exit code of the most recently completed command. Conventionally, `0` means success and a non-zero value indicates failure.

Try:

```bash
grep 'NOT_PRESENT' /root/linux-course/week2/logs/application.log
echo $?
```

The search should return a non-zero exit code if there is no match. This is useful because CI pipelines often use exit codes to decide whether a step passed or failed.

- [ ] Day 4 processes and resource checks completed

## Day 5 — Networking fundamentals 🌐

### Real-life example

A test cannot reach an API. You need to separate DNS issues, connectivity issues, incorrect ports, and application failures.

Start with:

```bash
ip addr
ip route
```

If the optional tools are missing, install them inside Debian:

```bash
apt update
apt install -y iproute2 iputils-ping curl dnsutils
```

Then practise:

```bash
ping -c 4 1.1.1.1
curl -I https://example.com
getent hosts example.com
```

`ping` may be blocked by a network, so a failed ping alone does not prove a service is down. `curl` tests an HTTP request; `getent hosts` can help inspect name resolution.

### Start a local HTTP server

Inside Debian:

```bash
mkdir -p /root/linux-course/week2/web
echo 'Hello from Debian' > /root/linux-course/week2/web/index.html
cd /root/linux-course/week2/web
apt install -y python3
python3 -m http.server 8000 --bind 0.0.0.0
```

Leave this command running. In a second shell, enter the same container and run:

```bash
curl http://127.0.0.1:8000
```

Expected response includes:

```text
Hello from Debian
```

Stop the server with `Ctrl+C` in the first shell.

**Docker networking lesson:** This server is reachable from within the container. To reach it from the Mac, Docker normally needs a published port such as `-p 8000:8000` when the container is created. We will practise port publishing in Week 3.

### Find which process is using a port

Real-life example: a dev server fails to start with "address already in use", or you find an old server still running on a port. Find out what owns the port, then stop it.

```bash
# 1. List every process listening on a TCP port
lsof -nP -iTCP -sTCP:LISTEN

# 2. Check one specific port (example: 5185)
lsof -nP -i :5185

# 3. See the full command, parent PID and uptime of that process
ps -o pid,ppid,etime,command -p <PID>

# 4. See which folder the process was started from
lsof -a -p <PID> -d cwd

# 5. Stop it gracefully (SIGTERM), then confirm the port is free
kill <PID>
lsof -nP -iTCP:5185 -sTCP:LISTEN   # no output = port is free
```

What the flags mean:

| Flag                 | Meaning                                                           |
| -------------------- | ----------------------------------------------------------------- |
| `-n`                 | Show IP addresses instead of resolving host names (faster)        |
| `-P`                 | Show port numbers instead of service names (`5185`, not a name)   |
| `-iTCP`              | Only TCP network connections                                      |
| `-sTCP:LISTEN`       | Only sockets that are listening (servers)                         |
| `-i :5185`           | Anything using port 5185, including client connections            |
| `-a -p <PID> -d cwd` | AND the filters: for this PID, show its current working directory |

How to read the output:

- `*:5185 (LISTEN)` — listening on **all** addresses, so other devices on the network can reach it.
- `127.0.0.1:5185` or `[::1]:5185` — listening on **localhost only**.
- `... -> [::1]:5185 (CLOSED)` — a client connection to the port, not the server itself.

`lsof` is built into macOS. Inside Debian, install it with `apt install -y lsof`, or use the alternative `ss -ltnp` (from `iproute2`). Use `kill -9 <PID>` only if a normal `kill` does not stop the process.

- [ ] Day 5 networking practice completed

## Day 6 — Packages, environment variables and Bash 📦

### Install packages

Debian uses `apt` to manage packages.

```bash
apt update
apt install -y curl nano
```

- `apt update` refreshes package indexes.
- `apt install` installs packages.
- `apt remove` removes a package.

### Environment variables

```bash
echo "$HOME"
echo "$PATH"
export APP_ENV=learning
echo "$APP_ENV"
```

Environment variables provide settings to processes. For example, an application might use `APP_ENV=test` to select test configuration. An `export`ed variable is inherited by commands launched from that shell.

### Write a small Bash script

```bash
mkdir -p /root/linux-course/week2/scripts
cat > /root/linux-course/week2/scripts/check-log.sh <<'EOF'
#!/bin/bash
LOG_FILE="/root/linux-course/week2/logs/application.log"

if grep -q "ERROR" "$LOG_FILE"; then
  echo "Errors found in application log"
  exit 1
else
  echo "No errors found"
  exit 0
fi
EOF

chmod +x /root/linux-course/week2/scripts/check-log.sh
/root/linux-course/week2/scripts/check-log.sh
echo "Exit code: $?"
```

This is a simplified QA-style log check. Since our sample log contains errors, it should report errors and return exit code `1`.

### Why this is useful

A CI job can run a script and fail the build when a required condition is not met. In real projects, use structured test reports and clear failure criteria rather than relying only on text matching.

- [ ] Day 6 packages and Bash practice completed

## Day 7 — Week 2 mini-project: diagnose a failed test 🕵️

Use the sample log created earlier.

1. Find the log file with `find`.
2. Search for `ERROR` with `grep -n`.
3. Inspect nearby entries using `head`, `tail`, or `less`.
4. Run the `check-log.sh` script and inspect its exit code.
5. Check disk usage with `df -h`.
6. Explain in your own words why the simulated application appears unhealthy.

**Expected conclusion:** The sample log reports a database connection failure and a request timeout. Those are symptoms to investigate, not proof of the underlying root cause.

- [ ] Week 2 mini-project completed
- [ ] Week 2 review completed

---

# 🐳 Week 3 — Docker fundamentals

## Day 1 — Images and containers

### The mental model

```text
🧾 Image: debian:bookworm
       │ docker run
       ▼
📦 Container: debian-lab
       │
       ├── filesystem changes
       ├── running processes
       └── container configuration
```

An **image** is a packaged template. A **container** is an instance created from an image. A container can be stopped and restarted; removing it removes its writable layer.

From the Mac terminal:

```bash
docker images
docker ps
docker ps -a
docker inspect debian-lab
```

Try a separate short-lived container:

```bash
docker run --rm debian:bookworm cat /etc/os-release
```

`--rm` removes that temporary container after it exits. It does not remove the image.

### Real-life example

A team can use the same versioned image to create repeatable test environments on developers' laptops and CI runners.

- [ ] Week 3 Day 1 completed

## Day 2 — Container lifecycle and commands

Run these from the Mac terminal:

```bash
docker ps -a
docker start debian-lab
docker exec -it debian-lab bash
```

Inside that shell:

```bash
whoami
pwd
exit
```

Back on the Mac:

```bash
docker stop debian-lab
docker ps -a
```

Useful commands:

```bash
docker logs debian-lab
docker inspect debian-lab
docker stats
```

`docker exec` runs an additional command in a running container. `docker logs` shows captured container output, when available. `docker stats` reports live resource usage.

**Troubleshooting distinction:** If the main process exits, the container stops. A container is not the same thing as a virtual machine with a full init system.

- [ ] Week 3 Day 2 completed

## Day 3 — Build your first Docker image

For this exercise, work in a folder on your **Mac**, not inside the Debian shell. Create a folder named `docker-web-lab` and add two files.

**File 1: `index.html`**

```html
<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>Docker Lab</title></head>
<body><h1>Hello from my Docker container!</h1></body>
</html>
```

**File 2: `Dockerfile`**

```dockerfile
FROM debian:bookworm
RUN apt-get update \
    && apt-get install -y --no-install-recommends python3 \
    && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY index.html /app/index.html
EXPOSE 8000
CMD ["python3", "-m", "http.server", "8000", "--bind", "0.0.0.0"]
```

Build the image from that folder in the Mac terminal:

```bash
docker build -t debian-web-lab:1.0 .
```

Run it with a published port:

```bash
docker run --name debian-web -d -p 8000:8000 debian-web-lab:1.0
```

Test it from the Mac:

```bash
curl http://localhost:8000
```

You should see the HTML for the page. Open `http://localhost:8000` in your browser to view it.

### Understand the Dockerfile

| Instruction | Meaning                                 |
| ----------- | --------------------------------------- |
| `FROM`      | Base image                              |
| `RUN`       | Execute build-time commands             |
| `WORKDIR`   | Set working directory inside the image  |
| `COPY`      | Copy files into the image               |
| `EXPOSE`    | Document the intended container port    |
| `CMD`       | Default command when a container starts |

`EXPOSE` alone does not publish a port. The `-p 8000:8000` option maps port 8000 on the Mac to port 8000 in the container.

### Inspect and clean up

```bash
docker logs debian-web
docker ps
docker stop debian-web
docker rm debian-web
```

Keep the image for later, or remove it when you no longer need it:

```bash
docker image rm debian-web-lab:1.0
```

- [ ] Week 3 Day 3 completed

## Day 4 — Ports and container networking

### Port mapping memory aid

```text
Mac browser
http://localhost:8000
        │
        ▼
Mac port 8000
        │  -p 8000:8000
        ▼
Container port 8000
        │
        ▼
Python HTTP server
```

Start the web container again if you still have the image:

```bash
docker run --name debian-web -d -p 8000:8000 debian-web-lab:1.0
curl -I http://localhost:8000
```

If port 8000 is already in use, choose another host port, for example `-p 8080:8000`, and test `http://localhost:8080`.

To inspect a published port:

```bash
docker port debian-web
```

**Real-life example:** A test runner may need to call a web service. The service must listen on the correct interface and the required port must be reachable from the test runner's network.

- [ ] Week 3 Day 4 completed

## Day 5 — Persistent data and volumes 💾

### Why volumes matter

A container's writable layer is not a reliable place for data that must survive container replacement. Volumes can store data independently of a container's lifecycle.

Create a named volume from the Mac terminal:

```bash
docker volume create linux-lab-data
docker volume ls
```

Write a file into it using a temporary container:

```bash
docker run --rm -v linux-lab-data:/data debian:bookworm \
  sh -c 'echo "This data lives in a Docker volume" > /data/note.txt'
```

Read it from another container:

```bash
docker run --rm -v linux-lab-data:/data debian:bookworm \
  cat /data/note.txt
```

The text should still be there because the volume is separate from the temporary container.

When you are certain you no longer need it, remove it with:

```bash
docker volume rm linux-lab-data
```

Do not remove the volume if you want to preserve the practice data.

### Bind mounts vs. named volumes

- **Bind mount:** maps a specific host path into a container; useful for source code and local development.

- **Named volume:** managed by Docker; useful for data that should persist independently of a container.

- [ ] Week 3 Day 5 completed

## Day 6 — Environment variables and configuration

Run a container with a configuration value:

```bash
docker run --rm -e APP_ENV=test debian:bookworm \
  sh -c 'echo "Environment: $APP_ENV"'
```

Expected output:

```text
Environment: test
```

Environment variables are useful for selecting test, staging, or development settings without hardcoding them in the image.

**Security rule:** Do not bake passwords, access tokens, or other secrets into a Dockerfile or image. Use appropriate secret-management facilities for real systems.

- [ ] Week 3 Day 6 completed

## Day 7 — Week 3 mini-project

Build and run the Debian web image from Day 3.

Checklist:

- [ ] Build `debian-web-lab:1.0`.
- [ ] Start a container with a published port.
- [ ] Fetch the page with `curl`.
- [ ] Inspect logs.
- [ ] Stop and remove the container.
- [ ] Explain the difference between an image, container, port mapping, and volume.

---

# 🧪 Week 4 — Dockerized Playwright and CI/CD

## Project goal

Build a repeatable workflow that runs browser tests in a container. This mirrors a common QA task: the test should run consistently on a laptop and in a CI environment.

```text
🧑‍💻 Source code + tests
          │
          ▼
🐳 Docker image
          │
          ▼
🧪 Playwright test runner
          │
          ├── pass/fail exit code
          └── HTML test report
                    │
                    ▼
              📊 CI pipeline
```

## Day 1 — Prepare a small Playwright project

Create a project folder on the Mac:

```bash
mkdir playwright-docker-lab
cd playwright-docker-lab
npm init -y
npm install --save-dev @playwright/test
npx playwright install
```

These commands require Node.js and npm on your Mac. If they are not installed, install a current supported Node.js LTS release first, or use the official Playwright container approach described below.

Create `tests/example.spec.js`:

```javascript
const { test, expect } = require('@playwright/test');

test('example.com has the expected heading', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page.locator('h1')).toHaveText('Example Domain');
});
```

Add a test script to `package.json`, for example:

```json
{
  "scripts": {
    "test:e2e": "playwright test"
  }
}
```

Merge the script into the existing `package.json`; do not replace any dependencies already present. Run locally:

```bash
npx playwright test
```

A network connection is needed for this example because it navigates to `https://example.com`.

- [ ] Week 4 Day 1 completed

## Day 2 — Use the official Playwright container

For fewer browser dependency problems, use the official Playwright image. The image version should match the installed Playwright package version in the project; consult the official Playwright Docker documentation before choosing a tag.

Official reference: https://playwright.dev/docs/docker

A general command pattern, run from the project directory on the Mac, is:

```bash
docker run --rm --init --ipc=host \
  -v "$PWD:/work" -w /work \
  mcr.microsoft.com/playwright:<matching-version>-noble \
  bash -lc 'npm ci && npx playwright test'
```

Replace `<matching-version>` with a real version tag matching your project's Playwright package. Do not type the angle brackets literally. `npm ci` expects a committed lockfile such as `package-lock.json`.

What the options do:

- `--rm`: remove the temporary container when it exits.
- `--init`: use a small init process to help manage child processes.
- `--ipc=host`: provides the IPC setting recommended for many Chromium workloads; understand your security/environment requirements before using it in sensitive contexts.
- `-v "$PWD:/work"`: mount the current project folder into `/work` in the container.
- `-w /work`: set the working directory.

This mounts the project from your Mac, so generated files may appear in the host project directory. Container user permissions can affect ownership of those files.

- [ ] Week 4 Day 2 completed

## Day 3 — Save and inspect test reports

Playwright can generate an HTML report. Configure it in `playwright.config.js`:

```javascript
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    headless: true
  }
});
```

After running tests, the report is commonly saved in `playwright-report/`. Check the actual project output:

```bash
ls -la
find . -maxdepth 2 -type f
```

If running in a disposable container, mount the project directory or a dedicated report directory so the report remains accessible after the container is removed.

**Real-life example:** A CI job should keep the HTML report as an artifact, especially when a test fails, so the team can inspect the failure later.

- [ ] Week 4 Day 3 completed

## Day 4 — Exit codes and failure handling

A CI pipeline needs to know whether tests passed. Playwright normally returns exit code `0` when all tests pass and a non-zero code when the test run fails.

Try a shell command:

```bash
npx playwright test
echo $?
```

Run `echo $?` immediately after the test command; another command would replace the previous exit code.

In CI, preserve the test command's exit code while still uploading reports. Avoid shell scripts that accidentally hide test failures by always returning success.

- [ ] Week 4 Day 4 completed

## Day 5 — Understand a simple CI/CD workflow

A typical automated test pipeline has stages:

1. Check out source code.
2. Set up Node.js or select a prepared container image.
3. Install locked dependencies.
4. Run Playwright tests.
5. Upload reports and failure artifacts.
6. Fail the job if the tests fail.

```text
Commit / pull request
        │
        ▼
Install dependencies
        │
        ▼
Run tests in Linux container
        │
    ┌───┴───┐
    ▼       ▼
  Pass     Fail
    │       │
    ▼       ▼
 Report   Report + investigate
```

The precise configuration depends on the CI service. The core principles are repeatable dependencies, visible logs, reliable exit codes, and retained reports.

- [ ] Week 4 Day 5 completed

## Day 6 — Troubleshooting containerized tests

Use this diagnostic sequence when a test fails:

1. **Check the exit code** — did the test process fail?
2. **Read the test output** — which assertion or setup step failed?
3. **Inspect logs** — is there a browser, network, or application error?
4. **Check networking** — can the test container reach the target URL or service?
5. **Check file paths and permissions** — can the runner read tests and write reports?
6. **Check versions** — does the Playwright package match the container image?
7. **Reproduce locally** — use the same image and command as CI.

Useful Docker commands from the Mac terminal:

```bash
docker ps -a
docker logs <container-name-or-id>
docker inspect <container-name-or-id>
docker stats
```

Replace placeholders with actual container names or IDs.

### Example diagnosis

**Symptom:** Tests pass on a laptop but fail in CI.

Possible causes include different browser/package versions, missing environment variables, network access differences, file permission issues, timing assumptions, or unavailable test data. Compare evidence before deciding on a fix.

- [ ] Week 4 Day 6 completed

## Day 7 — Capstone: Dockerized Playwright test runner 🎓

### Definition of done

- [ ] A Playwright test exists in the project.
- [ ] The project has a dependency lockfile.
- [ ] The test runs locally.
- [ ] The test runs inside a compatible Playwright container.
- [ ] The container run returns a meaningful exit code.
- [ ] A report can be inspected after the container exits.
- [ ] The workflow can be explained from source code to CI result.
- [ ] At least one intentional failure has been diagnosed using logs and output.

### Capstone reflection

Write a short answer for each:

- What problem does Docker solve for test automation?

- What is the difference between an image and a container?

- Why do volumes or bind mounts matter for reports?

- How does an exit code signal failure to CI?

- What would you check first if a test passes locally but fails in CI?

- [ ] Week 4 capstone completed

- [ ] Week 4 review completed

---

# 🧠 Quick command memory sheet

| Need to…                            | Start with                              |
| ----------------------------------- | --------------------------------------- |
| See current directory               | `pwd`                                   |
| List files, including hidden ones   | `ls -la`                                |
| Search text in logs                 | `grep -n 'ERROR' file.log`              |
| Find log files                      | `find . -name '*.log'`                  |
| Follow new log entries              | `tail -f file.log`                      |
| Inspect processes                   | `ps aux`                                |
| List all listening ports            | `lsof -nP -iTCP -sTCP:LISTEN`           |
| Find what is using a port           | `lsof -nP -i :5185`                     |
| Show a process's full command       | `ps -o pid,ppid,etime,command -p <PID>` |
| Stop a process gracefully           | `kill <PID>`                            |
| Check disk space                    | `df -h`                                 |
| Inspect a script's exit code        | `echo $?`                               |
| Inspect running containers          | `docker ps`                             |
| Inspect all containers              | `docker ps -a`                          |
| Read container output               | `docker logs <container>`               |
| Open a shell in a running container | `docker exec -it <container> bash`      |
| Build an image                      | `docker build -t name:tag .`            |
| Publish a port                      | `docker run -p HOST:CONTAINER image`    |
| Create persistent named storage     | `docker volume create name`             |

---

# 📈 Updated progress tracker

Tick these only after practising them.

## Week 2 — Linux administration

- [ ] Day 1 — Processes and signals
- [ ] Day 2 — Logs, `grep`, `find`, pipes and redirection
- [ ] Day 3 — Users, groups and permissions
- [ ] Day 4 — Resource inspection and exit codes
- [ ] Day 5 — Networking and local HTTP server
- [ ] Day 6 — Packages, environment variables and Bash
- [ ] Day 7 — Troubleshooting mini-project

## Week 3 — Docker fundamentals

- [ ] Day 1 — Images and containers
- [ ] Day 2 — Lifecycle, logs and `exec`
- [ ] Day 3 — Dockerfile and custom image
- [ ] Day 4 — Ports and networking
- [ ] Day 5 — Volumes and persistence
- [ ] Day 6 — Environment variables
- [ ] Day 7 — Docker mini-project

## Week 4 — Playwright and CI/CD

- [ ] Day 1 — Prepare a Playwright project
- [ ] Day 2 — Run tests in a compatible container
- [ ] Day 3 — Reports and artifacts
- [ ] Day 4 — Exit codes and failure handling
- [ ] Day 5 — CI/CD pipeline concepts
- [ ] Day 6 — Troubleshooting containerized tests
- [ ] Day 7 — Capstone project

## 🗒️ Session notes

- **Date / lesson:**
- **Commands practised:**
- **Real-life scenario:**
- **What worked:**
- **Error and how it was diagnosed:**
- **What I can explain without notes:**
- **What I need to revisit:**

---

## 🌱 Final learning principle

**See it → Run it → Break it safely → Diagnose it → Explain it → Repeat it.**

You do not need to memorise every option. Learn what a command is for, practise it in a safe lab, and learn how to find help when you need it.

---

# 🔄 Latest content update — Expanded Weeks 2, 3 and 4

> This addendum expands the existing Week 2–4 lessons with the latest troubleshooting workflow, hands-on QA examples, Docker practices, and an explicit GitHub Actions implementation. **All earlier journal content above has been retained.** These checklists remain unchecked until the exercises have actually been performed.

## 🛠️ Week 2 addendum — Linux administration and troubleshooting

### Day 1 — Users, groups and permissions

Start by understanding the identity and permissions of the process running your test script:

```bash
whoami
id
groups
cat /etc/passwd | head
cat /etc/group | head
ls -l /root/linux-course/week2/scripts/hello.sh
chmod +x /root/linux-course/week2/scripts/hello.sh
```

Create a small script and practise running it directly:

```bash
cat > /root/linux-course/week2/scripts/permission-check.sh <<'EOF'
#!/bin/sh
echo "Running as: $(whoami)"
echo "Working directory: $(pwd)"
EOF
chmod 750 /root/linux-course/week2/scripts/permission-check.sh
/root/linux-course/week2/scripts/permission-check.sh
```

`750` means owner has read/write/execute, group has read/execute, and others have no permissions. The `root` account in this lab can bypass many permission restrictions, so this exercise demonstrates the mode but is not a full test of least-privilege access. Do not change ownership or permissions on system directories as an experiment.

**QA connection:** A script that works locally but fails in CI may have the wrong executable bit, file owner, or read/write permissions.

- [ ] Week 2 Day 1 — Permissions exercise completed

### Day 2 — Log filtering and incident evidence

Use the existing sample log, then practise combining filters and saving evidence:

```bash
LOG=/root/linux-course/week2/logs/application.log
grep -nE 'ERROR|WARN' "$LOG"
grep -i 'timeout' "$LOG"
grep 'ERROR' "$LOG" > /root/linux-course/week2/logs/errors.txt
grep 'WARN' "$LOG" >> /root/linux-course/week2/logs/errors.txt
find /root/linux-course -type f -name '*.log'
```

Remember that `>` replaces a file while `>>` appends. Use `tail -f FILE` to follow a changing log and `Ctrl+C` to stop following it. Treat timestamps and messages as evidence; an error message is not necessarily the root cause.

- [ ] Week 2 Day 2 — Log evidence exercise completed

### Day 3 — Processes and signals

```bash
sleep 300 &
jobs
ps aux | grep '[s]leep 300'
pgrep -af 'sleep 300'
```

Find the PID of the process you started, then stop that process gracefully:

```bash
kill <PID>
```

Replace `<PID>` with the actual process ID. `SIGTERM` requests a graceful stop; `SIGKILL` (`kill -9`) forcibly terminates a process and should not be the first choice. `jobs` only shows jobs associated with the current shell, while `ps` and `pgrep` can inspect broader process lists.

- [ ] Week 2 Day 3 — Process and signal exercise completed

### Day 4 — Resource checks and exit codes

```bash
df -h
du -sh /root/linux-course
free -h
top
true; echo $?
false; echo $?
grep 'TEXT_THAT_DOES_NOT_EXIST' /root/linux-course/week2/logs/application.log
echo $?
```

The last command should return a non-zero code if no line matches. Check `$?` immediately after the command you want to inspect. Resource values inside Docker may describe the container/VM environment rather than the full macOS host.

- [ ] Week 2 Day 4 — Resource and exit-code exercise completed

### Day 5 — Network diagnostics

```bash
ip addr
ip route
getent hosts example.com
curl -I https://example.com
```

If the tools are missing in Debian, install them with `apt update` followed by `apt install -y iproute2 iputils-ping curl dnsutils`. A blocked `ping` does not by itself prove a service is unavailable. Use `curl` to test HTTP reachability and check DNS separately.

For the local HTTP server exercise, start `python3 -m http.server 8000 --bind 0.0.0.0` in one shell and use `curl http://127.0.0.1:8000` from another shell in the same container. To access it from macOS, the container must have been created with a port mapping such as `-p 8000:8000`.

- [ ] Week 2 Day 5 — Network checks completed

### Day 6 — Bash script with useful exit codes

Use a script that distinguishes a missing log from a log containing errors:

```bash
cat > /root/linux-course/week2/scripts/check-log.sh <<'SCRIPTEND'
#!/bin/bash
set -u
LOG_FILE="/root/linux-course/week2/logs/application.log"

if [[ ! -f "$LOG_FILE" ]]; then
  echo "ERROR: Log file not found: $LOG_FILE" >&2
  exit 2
fi

if grep -q 'ERROR' "$LOG_FILE"; then
  echo "ERROR: Application errors found"
  exit 1
fi

echo "OK: No application errors found"
exit 0
SCRIPTEND
chmod +x /root/linux-course/week2/scripts/check-log.sh
/root/linux-course/week2/scripts/check-log.sh
echo "Exit code: $?"
```

Here, `0` means no matching errors, `1` means errors were found, and `2` means the input log is missing. These are choices made by this example script, not universal meanings for every program. `set -u` catches references to unset variables; `set -e` has important exceptions and should not be treated as a substitute for deliberate error handling.

- [ ] Week 2 Day 6 — Bash diagnostic script completed

### Day 7 — Incident report mini-project

Create a report directory and collect evidence:

```bash
mkdir -p /root/linux-course/week2/reports
LOG=/root/linux-course/week2/logs/application.log
grep -nE 'ERROR|WARN' "$LOG" > /root/linux-course/week2/reports/diagnostic-report.txt
df -h >> /root/linux-course/week2/reports/diagnostic-report.txt
```

Write a short incident report with these headings: symptom; evidence; likely cause; unknowns; next investigation; and verification. Keep facts separate from hypotheses. The sample log shows a database connection failure and a request timeout, but does not prove the underlying root cause.

- [ ] Week 2 mini-project and review completed

## 🐳 Week 3 addendum — Docker fundamentals

### Day 1 — Inspect images and containers

Run in the **Mac terminal**:

```bash
docker images
docker ps
docker ps -a
docker inspect debian-lab
docker run --rm debian:bookworm cat /etc/os-release
```

`docker run` creates and starts a new container; `docker start` restarts an existing stopped container; `docker exec` runs an additional command inside a running container. Docker Desktop on Apple Silicon runs Linux containers inside its managed Linux environment.

- [ ] Week 3 Day 1 — Image/container inspection completed

### Day 2 — Lifecycle and troubleshooting

```bash
docker ps -a
docker start debian-lab
docker exec -it debian-lab bash
```

Inside the container, run `whoami`, `pwd`, and `exit`. Back on the Mac:

```bash
docker logs debian-lab
docker inspect debian-lab
docker stats
docker stop debian-lab
```

A container stops when its main process exits. `docker exec` requires a running container. Keep `debian-lab` if you want to retain its writable-layer files; do not remove it as part of routine practice.

- [ ] Week 3 Day 2 — Lifecycle checks completed

### Day 3 — Build and run a Debian web image

In a folder on the Mac named `docker-web-lab`, create `index.html` and this `Dockerfile`:

```dockerfile
FROM debian:bookworm
RUN apt-get update \
    && apt-get install -y --no-install-recommends python3 \
    && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY index.html /app/index.html
EXPOSE 8000
CMD ["python3", "-m", "http.server", "8000", "--bind", "0.0.0.0"]
```

Build and run from that folder:

```bash
docker build -t debian-web-lab:1.0 .
docker run --name debian-web -d -p 8000:8000 debian-web-lab:1.0
curl http://localhost:8000
docker logs debian-web
```

If port 8000 is busy, use `-p 8080:8000` and request `http://localhost:8080`. If the container name already exists, inspect `docker ps -a` before removing or renaming anything. `EXPOSE` documents a port; it does not publish it by itself.

- [ ] Week 3 Day 3 — Custom image built and tested

### Day 4 — Networks and ports

```bash
docker network create qa-lab-network
docker network ls
docker network inspect qa-lab-network
```

A user-defined bridge network lets attached containers reach each other by container name. To connect a running container, use `docker network connect qa-lab-network <container-name>` with a real container name. `localhost` inside a container refers to that container, not automatically to the Mac or another container.

- [ ] Week 3 Day 4 — Network concepts practised

### Day 5 — Persistent data

```bash
docker volume create linux-lab-data
docker volume inspect linux-lab-data
docker run --rm -v linux-lab-data:/data debian:bookworm \
  sh -c 'echo "Persistent QA report" > /data/report.txt'
docker run --rm -v linux-lab-data:/data debian:bookworm cat /data/report.txt
```

The second container can read the report because it is stored in a named volume. A bind mount such as `-v "$PWD:/app" -w /app` is useful for local source code. Do not remove a volume until you are sure its data is no longer needed.

- [ ] Week 3 Day 5 — Volume persistence verified

### Day 6 — Environment configuration

```bash
docker run --rm -e APP_ENV=test debian:bookworm sh -c 'echo "Environment: $APP_ENV"'
```

For multiple settings, use `-e KEY=value` or a local `--env-file .env` file. Do not commit secrets to source control or bake credentials into Docker images. `ARG` is generally a build-time value, while `ENV` defines an image/container environment variable; neither is a safe secret store.

- [ ] Week 3 Day 6 — Environment variables practised

### Day 7 — Week 3 mini-project checklist

- [ ] Build `debian-web-lab:1.0`.
- [ ] Run it with a published port and verify using `curl`.
- [ ] Inspect logs and diagnose one intentionally introduced issue.
- [ ] Create and read a file in a named volume.
- [ ] Explain image vs. container, port mapping, bind mount vs. volume, and container lifecycle.
- [ ] Clean up only resources created for this exercise; preserve `debian-lab` and any data you want to keep.

## 🧪 Week 4 addendum — Dockerized Playwright and CI/CD

### Day 1 — Prepare a Playwright project on the Mac

Check prerequisites:

```bash
node --version
npm --version
docker --version
```

Create the project and install Playwright Test:

```bash
mkdir -p ~/playwright-docker-lab
cd ~/playwright-docker-lab
npm init -y
npm install --save-dev @playwright/test
mkdir -p tests
```

Create `tests/example.spec.js`:

```javascript
const { test, expect } = require('@playwright/test');

test('Example Domain displays the expected heading', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page.locator('h1')).toHaveText('Example Domain');
});
```

Add a script without replacing existing dependencies:

```bash
npm pkg set 'scripts.test:e2e=playwright test'
npx playwright install chromium
npm run test:e2e
```

This test needs network access to `https://example.com`. Commit `package-lock.json` so CI can use `npm ci` reproducibly.

- [ ] Week 4 Day 1 — Local Playwright test passed

### Day 2 — Run tests in the official Playwright image

Check the installed package version with `npm ls @playwright/test`. Choose an official Playwright image tag whose version matches the installed package, and verify it against https://playwright.dev/docs/docker. Do not copy an example version blindly.

Run from the project folder on the Mac, replacing the placeholder with a verified tag:

```bash
docker run --rm --init --ipc=host \
  -v "$PWD:/work" \
  -w /work \
  mcr.microsoft.com/playwright:<matching-version>-noble \
  bash -lc 'npm ci && npx playwright test'
```

`npm ci` requires a lockfile. `--rm` removes the temporary container after exit, `--init` helps manage child processes, and the bind mount makes project files and reports available on the Mac. `--ipc=host` is commonly recommended for Chromium workloads; review the security and isolation implications before using it in sensitive workloads.

- [ ] Week 4 Day 2 — Dockerized test run passed

### Day 3 — Configure reports and failure evidence

Create or update `playwright.config.js`:

```javascript
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    headless: true,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure'
  }
});
```

Run `npm run test:e2e`, inspect `playwright-report/`, and open the report with `npx playwright show-report`. Trace files and screenshots can contain sensitive test data, URLs, or page content; apply appropriate access and retention controls.

- [ ] Week 4 Day 3 — Report and failure evidence verified

### Day 4 — Preserve meaningful exit codes

```bash
true; echo $?
false; echo $?
npm run test:e2e
echo $?
```

A successful test run should return `0`; a failed test run should return non-zero. Check the status immediately after the command. Shell wrappers must not hide failures by ending with an unrelated successful command. `set -e` has exceptions; use explicit checks when failure handling matters.

- [ ] Week 4 Day 4 — Exit-code behaviour understood

### Day 5 — GitHub Actions workflow

Create `.github/workflows/playwright.yml`. Replace the image placeholder with a real, verified tag matching the Playwright package in `package-lock.json`:

```yaml
name: Playwright Docker Tests

on:
  push:
  pull_request:

jobs:
  e2e:
    runs-on: ubuntu-latest
    steps:
      - name: Check out repository
        uses: actions/checkout@v4

      - name: Run Playwright tests in Docker
        run: |
          docker run --rm --init --ipc=host \\
            -v "$GITHUB_WORKSPACE:/work" \\
            -w /work \\
            mcr.microsoft.com/playwright:<matching-version>-noble \\
            bash -lc 'npm ci && npx playwright test'

      - name: Upload HTML report
        if: always()
        uses: actions/upload-artifact@v4
        with:
          name: playwright-report
          path: playwright-report/
          if-no-files-found: ignore
          retention-days: 7
```

The workflow checks out the repository, runs tests in a container, and attempts to upload the HTML report even if the test step fails. Reports will only exist if Playwright generated them. For production, review and pin third-party actions according to your organisation's supply-chain policy, and use a verified image tag. The runner needs Docker and network access to pull the image and reach the test target.

- [ ] Week 4 Day 5 — GitHub Actions workflow added and reviewed

### Day 6 — Troubleshooting decision checklist

If containerized tests fail, investigate in this order:

1. **Exit status:** Did the test command fail, or did setup fail first?

2. **Dependency lock:** Is `package-lock.json` committed and does `npm ci` succeed?

3. **Version match:** Does the Playwright image version match the installed package?

4. **Network:** Can the test container reach the target URL/service?

5. **Addressing:** Remember `localhost` inside a container points to that container.

6. **Paths and permissions:** Is the test directory mounted at `/work`, and can the process write the report?

7. **Artifacts:** Does `playwright-report/` exist? Is upload configured to run after failures?

8. **Evidence:** Inspect test output, traces, screenshots, `docker ps -a`, `docker logs`, and `docker inspect` as applicable.
- [ ] Week 4 Day 6 — Troubleshooting checklist practised

### Day 7 — Capstone and intentional failure

- [ ] Run the test locally and confirm the expected pass result.
- [ ] Run the same test using the compatible Playwright container.
- [ ] Confirm the HTML report is available after the container exits.
- [ ] Temporarily change the expected heading to an incorrect value and verify a non-zero exit code.
- [ ] Inspect the failure output/report and explain the reason.
- [ ] Restore the correct assertion and confirm the test passes again.
- [ ] Explain how the exit code makes the CI job fail and how the report artifact supports investigation.

Reflection questions:

- What does Docker make more repeatable in this test workflow?

- Why should the Playwright image and package versions match?

- Why does a bind mount help preserve reports?

- How do logs, traces, screenshots, and exit codes serve different diagnostic purposes?

- What would you investigate first if a test passes on the Mac but fails in CI?

- [ ] Week 4 capstone and review completed

## 🔗 References for Week 4

- Playwright Docker documentation: https://playwright.dev/docs/docker
- Node.js downloads and supported releases: https://nodejs.org/
- GitHub Actions documentation: https://docs.github.com/actions

## 🧾 Latest update notes

- Existing journal content was retained; this addendum expands the exercises and adds a concrete GitHub Actions workflow.
- Checklists are intentionally left unchecked because this update does not mean the commands have been executed.
- Before deleting containers, images, networks, or volumes, inspect the target and confirm it is safe to remove.

## Reference

- [ChatGPT](https://chatgpt.com/g/g-p-6adc2fb4f36881919b1b3bfd904d27ca-linux/c/6adc2c20-a840-83ee-b443-9cd19b5530b2)
- [Tbd](Tbd)