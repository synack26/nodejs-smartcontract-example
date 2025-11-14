const { Web3 } = require('web3');
const { abi } = require('./compile');
 
const rpcURL = 'http://<IP NODE VALIDATOR>:8545';
const web3 = new Web3(rpcURL);
 
// --- KONFIGURASI PENTING (GANTI DENGAN DATA ANDA) ---
const contractAddress = '0xb0...'; // Alamat kontrak hasil deploy sebelumnya
const userAddress = '0xa7...';
const userPrivateKey = '0x8c...';
// ----------------------------------------------------
 
const userAccount = web3.eth.accounts.privateKeyToAccount(userPrivateKey);
const contract = new web3.eth.Contract(abi, contractAddress);
 
async function interact() {
	// 1. Membaca pesan awal (Read Operation - Gratis & Cepat)
	console.log('Membaca pesan dari kontrak...');
	const currentMessage = await contract.methods.message().call();
	console.log('Pesan saat ini:', currentMessage);
 
	// 2. Memperbarui pesan (Write Operation - Membutuhkan Transaksi)
	console.log('\nMengirim transaksi untuk mengubah pesan...');
	const newMessage = 'Belajar Besu itu menyenangkan!';
	const setMessageTx = contract.methods.setMessage(newMessage);
 
	const gas = await setMessageTx.estimateGas({ from: userAddress });
	const nonce = await web3.eth.getTransactionCount(userAddress);
	const gasPrice = await web3.eth.getGasPrice();
	
	const txObject = {
    	from: userAddress,
    	to: contractAddress,
    	data: setMessageTx.encodeABI(),
    	gas,
    	nonce,
    	gasPrice,
	};
 
	const signedTx = await userAccount.signTransaction(txObject);
	const txReceipt = await web3.eth.sendSignedTransaction(signedTx.rawTransaction);
	console.log('Pesan berhasil diubah! Hash Transaksi:', txReceipt.transactionHash);
 
	// 3. Membaca pesan lagi untuk verifikasi
	console.log('\nMembaca pesan lagi setelah diubah...');
	const updatedMessage = await contract.methods.message().call();
	console.log('Pesan baru:', updatedMessage);
}
 
interact();
