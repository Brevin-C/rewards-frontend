


// const chain = {
//     nativeCurrency: {
//         name: 'FIL',
//         decimals: 18,
//         symbol: "FIL"
//     },
//     blockExplorerUrls: ['https://explorer.glif.io'],
//     chainId: '0x13a',//314
//     chainName: 'Filecoin Mainnet',
//     rpcUrls: ['https://api.node.glif.io/rpc/v1'] /* ... */,
// }
const chain = {
    nativeCurrency: {
        name: 'Ether',
        symbol: 'ETH',
        decimals: 18, 
    },
    blockExplorerUrls: ['https://etherscan.io/'],
    chainId: '0x1',
    chainName: 'Ethereum',
    rpcUrls: [
        'https://mainnet.infura.io/v3/YOUR_PROJECT_ID',
        'https://cloudflare-eth.com/', 
    ]
}

export default chain