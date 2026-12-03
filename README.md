# 路线 B：TON 支付小游戏模板

> 收入原生链上（TON），直接进开发者钱包（可填 OKX TON 充值地址），**零法币桥**。
> 这是「只有 OKX 收款」硬约束下的主战场。

## 已实现

- ⛏️ 点击挖币小游戏（tap-to-earn，本机存档）
- 🔌 TON 钱包连接（@tonconnect/ui v2）
- 💰 TON 支付买金币（`sendTransaction` → 开发者钱包）
- 钱包状态监听

## 上线前需替换（2 处配置 + 主人 2 个动作）

1. 改 `index.html` 顶部 `DEV_WALLET` = 主人 OKX 的 TON 充值地址。
2. 改 `index.html` 顶部 `MANIFEST_URL` = 部署后的 manifest 地址。
3. 主人动作①：BotFather 创建 bot（`/newbot`），拿到 bot 用于关联 Mini App。
4. 主人动作②：提供 OKX 的 TON 充值地址（收款用）。

## 部署

1. 把 `index.html` + `tonconnect-manifest.json` 部署到 HTTPS 静态托管（GitHub Pages 即可）。
2. BotFather 里给 bot 配 Mini App（menu button → 指向部署后的 URL）。
3. 完成。用户在 TG 里打开游戏，用 TON 钱包买金币，收入直进开发者钱包。

## 说明

- 支付走「方案1 直接 TON 支付」，抽成仅链上 gas，无平台抽成。
- 当前「支付成功→金币到账」是前端简化逻辑；**真实项目必须后端监听链上交易验证后再入账**，否则可被伪造。
- 可选扩展：Stars 内购（方案2）、加密广告（方案3）、TACT 合约发游戏代币。

## 安全注意

`DEV_WALLET` 是收款地址（公开），不是私钥。私钥永远只在 OKX，不进代码。
