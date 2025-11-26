import WebSocket from 'ws';

const ETH_WS_URL = 'ws://127.0.0.1:8545';

const ws = new WebSocket(ETH_WS_URL);

ws.on('open', () => {
  console.log('Connected to Ethereum node');

  // Subscribe to new block headers
  ws.send(JSON.stringify({
    jsonrpc: '2.0',
    id: 1,
    method: 'eth_subscribe',
    params: ['newHeads']
  }));
});

ws.on('message', (data) => {
  const message = JSON.parse(data.toString());

  // Handle subscription confirmation
  if (message.id === 1 && message.result) {
    console.log('Subscribed to new blocks, subscription ID:', message.result);
    return;
  }

  // Handle new block notifications
  if (message.method === 'eth_subscription' && message.params?.result) {
    const block = message.params.result;
    console.log('New block:', {
      number: parseInt(block.number, 16),
      hash: block.hash,
      timestamp: new Date(parseInt(block.timestamp, 16) * 1000).toISOString()
    });
  }
});

ws.on('error', (error) => {
  console.error('WebSocket error:', error.message);
  process.exit(1);
});

ws.on('close', () => {
  console.log('Connection closed');
  process.exit(0);
});
