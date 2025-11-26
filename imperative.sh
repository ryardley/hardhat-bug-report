# Function to send RPC request.
send_rpc() {
    local method="$1"
    local params="$2"
    curl -X POST \
        -H "Content-Type: application/json" \
        -d "{\"jsonrpc\":\"2.0\",\"method\":\"$method\",\"params\":$params,\"id\":1}" \
        http://localhost:8545 > /dev/null 2>&1
}

send_rpc "evm_setIntervalMining" "[1000]"

node block_listen.mjs
