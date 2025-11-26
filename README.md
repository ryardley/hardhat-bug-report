Hardhat does not trigger block listening over websocket.

```ts
// Hardhat config
{
  networks: {
    hardhat: {
      type: 'edr-simulated',
      chainType: 'l1',
      mining: {
        auto: true,
        interval: 1000
      }
    },
  },
}
```

When I run:

```
pnpm hardhat node
```

I then in a second terminal run:

```
node block_listen.mjs
Connected to Ethereum node
Subscribed to new blocks, subscription ID: 0x1
```

The process never gets blocks

---

With anvil this works:

```
anvil --block-time 1
```

Then in a second terminal:

```
node block_listen.mjs

 node block_listen.mjs
Connected to Ethereum node
Subscribed to new blocks, subscription ID: 0x566d385a38525469557154746f534d31
New block: {
  number: 4,
  hash: '0x5081427c8dd41c970c588b9f6d0e7940db3e5dbee62db26b8e3dca2187f59644',
  timestamp: '2025-11-26T14:28:36.000Z'
}
New block: {
  number: 5,
  hash: '0x81f2d1363f588a36ac7654213753cfe487213d0a87f95a1acb76ced34f35e6ca',
  timestamp: '2025-11-26T14:28:37.000Z'
}
New block: {
  number: 6,
  hash: '0x60467c53336b1d9b6a45f91c86a50ee9b1c790d41c6efb050ea2f4693ace8070',
  timestamp: '2025-11-26T14:28:38.000Z'
}
New block: {
  number: 7,
  hash: '0x1591c141da8336a61fe9eeb8ae0415d1aa3f89662c3ff2e0c4e69247f42738c6',
  timestamp: '2025-11-26T14:28:39.000Z'
}
New block: {
  number: 8,
  hash: '0x707aa9de98b02e183ab4484ed476afe82aab938c1b791bbabfab22324cf2f157',
  timestamp: '2025-11-26T14:28:40.000Z'
}

```


versions:

```
> node --version
v22.14.0

> p hardhat --version
3.0.15
```

---

### Update

After more investigation I found that making an imperative call to `evm_setIntervalMining` works.

I set up a script to demonstrate this.

```
pnpm hardhat node
```

```
./imperative.sh
```
