# 🏰 Open Block War — 开源直播互动方块大战

> **弹幕即指令，礼物即战力。**  
> 一款为 B站直播打造的实时互动游戏——观众发弹幕加入阵营、刷礼物增强兵力，在方块战场上争夺领土。

---

## ✨ 特色

| 特性 | 说明 |
|------|------|
| 🎮 **弹幕对战** | 观众发弹幕即可加入阵营、发兵、回城、强化 |
| 🎁 **礼物互动** | 所有礼物实时影响战场（加速、增兵、变大） |
| 🎨 **9 款皮肤** | 内置多主题，支持自定义贴图、颜色、名称 |
| 🐍 **稳定弹幕** | Python 桥接 + bilibili-api-python，告别 WebSocket 断连 |
| 🖥️ **OBS/直播姬** | 浏览器源一键接入，1120×1120 完美适配 |
| 🆓 **开源免费** | GPLv3 协议，自由修改和分发 |

---

## 🎨 内置皮肤

### default · 四色大战
红、蓝、黄、绿经典四阵营对战。

### fiveColor · 五色大战
红、蓝、黄、绿、紫五方混战。

### threeKingDom · 三国大战
魏、蜀、吴三足鼎立。

### war3 · 魔兽争霸 🏆
4 个种族（人族、兽族、不死、暗夜），每族 30+ 兵种（N/R/SR/SSR 分级），带自定义贴图。

### jiangHu · 江湖传说
少林、武当、明教、丐帮四大门派。

### redAlert · 红色警戒
苏军、盟军、尤里三方势力。

### minecraft · 我的世界
主世界、下界、末地、古代城，带方块贴图。

### sevenKingDom7 · 七国争霸
齐、楚、燕、秦、赵、魏、韩七国混战。

### warOfFiveDynasties · 五朝之争
唐、宋、元、明、清五代争霸。

---

## 🎮 游戏机制

### 弹幕指令

| 弹幕 | 效果 |
|------|------|
| `红` / `蓝` / `黄` / `绿` | 加入对应阵营 |
| `投靠 蓝` | 更换阵营 |
| `TP` 或 `B` | 回城 |
| 任意 2 字以上弹幕 | 随机强化 |
| `发兵` | 消耗积分发兵 |

### 礼物效果

| 礼物 | 效果 |
|------|------|
| 辣条 / 荧光棒 / 小心心 | 微微加速 |
| 打call / 弱鸡 | 增派兵力 |
| 小花花 / 大气 | 超级加速 |
| 这个好诶 / 666 | 变大 |
| i了i了 / 钻石 | 立即发兵 |

---

## 🚀 快速开始

### 前置条件

- **Node.js** 16+ + **pnpm**
- **Python** 3.9+

### 安装 & 启动

```bash
# 1. 安装前端依赖
pnpm install

# 2. 安装 Python 桥接依赖
pip install -r bridge/requirements.txt

# 3. 启动（两个终端）
pnpm bridge     # 终端 1：弹幕桥接
pnpm dev        # 终端 2：游戏

# 或一键启动
pnpm add -g concurrently
pnpm dev:all
```

### 打开浏览器

```
http://localhost:5173/你的B站直播间号
```

切换主题：`http://localhost:5173/25093886?theme=war3`

---

## 📺 直播姬 / OBS 设置

1. 添加 **浏览器源**
2. URL: `http://localhost:5173/25093886`
3. 宽度: **1120**，高度: **1120**
4. 勾选 **启用硬件加速**

---

## 🎨 自定义皮肤

创建 `src/config/themes/myTheme.ts`：

```typescript
const myTheme: Partial<ConfigState> = {
  gameName: "我的主题",
  teams: [{
    name: "阵营名",
    shortName: "简",
    color: 0xff0000,
    joinCommand: ["红"],
    homeX: 2, homeY: 2,
    icon: "/path/icon.png",
    tile: "/path/tile.png",
  }],
  endTime: 600,
};
```

在 `src/config/themes/index.ts` 中注册即可。

---

## 🏗️ 项目结构

```
open-block-war/
├── bridge/              # Python 弹幕桥接
│   ├── ws_bridge.py     # WebSocket 桥接服务器
│   └── requirements.txt # Python 依赖
├── api/                 # Express API
├── src/
│   ├── config/themes/   # 12 款独立主题
│   ├── Game/            # 游戏引擎核心
│   ├── Live/            # 弹幕/礼物接入
│   ├── UI/              # React 界面
│   └── store/           # Redux 状态
└── assets/              # 文档截图
```
