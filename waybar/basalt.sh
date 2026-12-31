#!/bin/sh
set -eu

state=$(systemctl --user show basalt.service -p ActiveState --value)

case "$state" in
    active) icon=●; action=stop ;;
    activating|reloading) icon=◐; action=stop ;;
    deactivating) icon=◐; action=start ;;
    failed) icon=✕; action=start ;;
    *) icon=○; action=start ;;
esac

if [ "${1:-}" = toggle ]; then
    exec systemctl --user --no-block "$action" basalt.service
fi

printf '{"text":"%s Basalt","class":"%s","tooltip":"Basalt: %s · Port 9090\\nLeft click: %s\\nRight click: restart"}\n' "$icon" "$state" "$state" "$action"
