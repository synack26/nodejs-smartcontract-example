const fs = require('fs');
const solc = require('solc');
 
// Baca kode sumber
const source = fs.readFileSync('Announcement.sol', 'utf8');
 
const input = {
	language: 'Solidity',
	sources: {
    	'Announcement.sol': {
        	content: source,
    	},
	},
	settings: {
    	outputSelection: {
        	'*': {
            	'*': ['*'],
        	},
    	},
	},
};
 
// Compile
const output = JSON.parse(solc.compile(JSON.stringify(input)));
const contract = output.contracts['Announcement.sol'].Announcement;
 
// Ekspor ABI dan Bytecode
module.exports = {
	abi: contract.abi,
	bytecode: contract.evm.bytecode.object,
};
 
console.log('Contract compiled successfully!');
console.log('ABI:', JSON.stringify(contract.abi));
