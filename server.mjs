// server.mjs — TON 小游戏后端：解析 USDT jetton wallet + 服务静态游戏
// 用法：node server.mjs（默认 3000 端口，可用 PORT 环境变量覆盖）
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ton from '@ton/ton';
import core from '@ton/core';

const { TonClient, JettonMaster } = ton;
const { Address } = core;

const USDT_MASTER = 'EQCxE6mUtQJKFnGfaROTKOt1lZbDiiX1kCixRv7Nw2Id_sDs';
const DEV_WALLET = 'UQAzACOho-BIilba6LzztwTwtWO38gZNIewMwW6pQ3v65md4';
const PORT = process.env.PORT || 3000;

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const client = new TonClient({ endpoint: 'https://toncenter.com/api/v2/jsonRPC' });

const json = (res, code, obj) => {
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(obj));
};

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');

  // API：解析某钱包的 USDT jetton wallet 地址
  if (url.pathname === '/api/resolve-jetton-wallet') {
    const owner = url.searchParams.get('owner');
    if (!owner) return json(res, 400, { error: 'missing owner' });
    try {
      const master = JettonMaster.create(Address.parse(USDT_MASTER));
      const provider = client.provider(master.address);
      const wallet = await master.getWalletAddress(provider, Address.parse(owner));
      return json(res, 200, { jettonWallet: wallet.toString() });
    } catch (e) {
      return json(res, 500, { error: String(e) });
    }
  }

  // 静态服务 index.html
  if (url.pathname === '/' || url.pathname === '/index.html') {
    const html = fs.readFileSync(path.join(__dirname, 'index.html'));
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    return res.end(html);
  }

  res.writeHead(404);
  res.end('not found');
});

server.listen(PORT, () => {
  console.log(`TON game server listening on :${PORT}`);
  console.log(`收款地址（USDT-TON）: ${DEV_WALLET}`);
});
