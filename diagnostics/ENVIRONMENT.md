# Environment Diagnostics

## User

- `whoami`: root
- `id`: uid=0(root) gid=0(root) groups=0(root)

## OS

- `uname -a`: Linux eefb3200a9c8 6.12.13 #1 SMP Thu Mar 13 11:34:50 UTC 2025 x86_64 x86_64 x86_64 GNU/Linux
- `lsb_release -a`:
  - Distributor ID: Ubuntu
  - Description: Ubuntu 24.04.3 LTS
  - Release: 24.04
  - Codename: noble

## Working Directory

- `pwd`: /workspace/animate.css

## Disk

- `df -h .`:
  - Filesystem: /dev/vda
  - Size: 63G
  - Used: 26G
  - Avail: 34G
  - Use%: 44%
  - Mounted on: /

## Memory

- `free -h`:
  - Mem total: 17Gi
  - Mem used: 644Mi
  - Mem free: 16Gi
  - Shared: 44Ki
  - Buff/cache: 947Mi
  - Available: 17Gi
  - Swap total: 0B
  - Swap used: 0B
  - Swap free: 0B

## Tooling

- `node -v`: v22.21.1
- `npm -v`: 11.4.2 (with warning: Unknown env config "http-proxy")
