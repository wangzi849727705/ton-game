// test_jetton.mjs — 验证 USDT jetton wallet 地址解析（toncenter RPC）
import ton from '@ton/ton';
import core from '@ton/core';
const { TonClient, JettonMaster } = ton;
const { Address } = core;

const USDT_MASTER = 'EQCxE6mUtQJKFnGfaROTKOt1lZbDiiX1kCixRv7Nw2Id_sDs';
const OWNER = 'UQAzACOho-BIilba6LzztwTwtWO38gZNIewMwW6pQ3v65md4'; // 收款地址

const client = new TonClient({ endpoint: 'https://toncenter.com/api/v2/jsonRPC' });
const master = JettonMaster.create(Address.parse(USDT_MASTER));
const provider = client.provider(master.address);

const data = await master.getJettonData(provider);
console.log('USDT supply:', data.totalSupply.toString());

const wallet = await master.getWalletAddress(provider, Address.parse(OWNER));
console.log('jetton wallet (友好):', wallet.toString());
