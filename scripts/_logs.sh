#!/bin/bash
# 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
docker logs sida --tail 50 2>&1
echo "=== ps ==="
docker ps -a --filter name=sida --format "{{.Status}}"
