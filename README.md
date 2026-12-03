# 路线 B：TON 支付小游戏模板（USDT-TON 收款）

> 收入用 **TON 网络上的 USDT**，直接进 OKX，**零法币桥**。
> 收款地址：`UQAzACOho-BIilba6LzztwTwtWO38gZNIewMwW6pQ3v65md4`（OKX USDT-TON 充值地址）

## 已实现

- ⛏️ 点击挖币小游戏（tap-to-earn，本机存档）
- 🔌 TON 钱包连接（@tonconnect/ui v2）
- 💰 **USDT-TON（jetton）转账**：已按 TEP-74 构造 jetton transfer 消息体（op 0xf8a7ea5 → USDT master → 收款地址）
- 钱包状态监听

## 上线前还需 2 步（真实收款必须）

1. **解析玩家的 USDT jetton wallet 地址**：用 `@ton/ton` 的 `JettonMinter.createFromAddress(USDT_MASTER).getWalletAddress(playerAddress)`（需一个 TON RPC，如 toncenter）。当前 demo 里这一步留了 TODO。
2. **BotFather 建 bot 关联 Mini App**（主人动作）。

## 主人动作

- ✅ 已提供 OKX USDT-TON 充值地址
- ⏳ BotFather 创建 bot（`/newbot`），拿 bot 用于关联 Mini App

## 部署

1. 部署到 HTTPS 静态托管（GitHub Pages 已部署：https://wangzi849727705.github.io/ton-game/）
2. BotFather 给 bot 配 Mini App（指向部署 URL）
3. 完成「jetton wallet 解析」这一步后即可真实收 USDT-TON

## 说明

- 收款走 USDT-TON（jetton），零法币桥、直接进 OKX。
- 前端「支付成功→金币入账」是简化逻辑；真实项目必须后端监听链上交易验证后再入账。
- USDT jetton master（TON）：`EQCxE6mUtQJKFnGfaROTKOt1lZbDiiX1kCixRv7Nw2Id_sDs`；USDT 6 位小数。
