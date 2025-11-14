const { Web3 } = require('web3');
const { abi, bytecode } = require('./compile'); // Impor hasil kompilasi
 
const rpcURL = 'http://<IP NODE VALIDATOR>:8545';
const web3 = new Web3(rpcURL);
 
// --- KONFIGURASI PENTING (GANTI DENGAN DATA ANDA) ---
const deployerAddress = '0xa7...';
const deployerPrivateKey = '0x8c...'; // Awali dengan '0x'
// ----------------------------------------------------
 
const deployerAccount = web3.eth.accounts.privateKeyToAccount(deployerPrivateKey);
 
async function deployContract() {
	console.log('Mempersiapkan untuk deploy kontrak...');
 
	const contract = new web3.eth.Contract(abi);
	const deployTx = contract.deploy({
    	data: '0x' + bytecode,
    	arguments: ['Halo, Jaringan Besu!'], // Pesan awal untuk constructor
	});
 
	const gas = await deployTx.estimateGas({ from: deployerAddress });
	console.log('Estimasi gas:', gas);
 
	// Get nonce for the account
	const nonce = await web3.eth.getTransactionCount(deployerAddress);
	console.log('Nonce:', nonce);
 
	const txObject = {
    	from: deployerAddress,
    	data: deployTx.encodeABI(),
    	gas,
    	nonce,
    	gasPrice: await web3.eth.getGasPrice(),
	};
 
	const signedTx = await deployerAccount.signTransaction(txObject);
	const txReceipt = await web3.eth.sendSignedTransaction(signedTx.rawTransaction);
 
	console.log('Kontrak berhasil di-deploy!');
	console.log('Alamat Kontrak:', txReceipt.contractAddress);
	// Simpan alamat ini untuk langkah selanjutnya!
}
 
deployContract();
