# 御金棋牌室 — 私人三人鬥地主
Node.js 20+，執行 npm test 測試牌型，npm start 啟動伺服器。Render 使用免費 Node Web Service，build: npm test，start: npm start。房主自訂虛擬底分，六位房號與密碼，三人準備後開局。語音採 WebRTC，需 HTTPS 及麥克風授權，預設 STUN，特定網路需另配 TURN。房間及積分暫存記憶體，重啟即清除。禁止現金交易，虛擬積分不具現金價值。
