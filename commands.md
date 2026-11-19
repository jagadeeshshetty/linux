# Commands to Remember

# Everything listening on TCP ports, with the process name and PID

```shell
lsof -nP -iTCP -sTCP:LISTEN

# One specific port
lsof -nP -iTCP:4000 -sTCP:LISTEN

# Just the PID on a port, handy for killing it
lsof -ti tcp:5173

kill $(lsof -ti tcp:5173)

# -n and -P show raw IP addresses and port numbers, so names aren't looked up and the command runs faster. Without sudo you only see your own processes. Use sudo lsof ... to include system services.

# Other options:
netstat -anv -p tcp | grep LISTEN   # older tool; shows PIDs on macOS
ps -p <PID> -o pid,command          # show the full command line for a PID

#To check this workspace's dev ports (hub 5173, stocks-expert API 4000, and the rest from 5174 to 5181):
lsof -nP -iTCP -sTCP:LISTEN | grep -E ':(3000|4000|4100|517[3-9]|518[01])\b'
```
