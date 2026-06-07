# TypingGames — 给孩子练打字

三个游戏共用一个菜单入口：

| 入口 | 适合 | 玩法 |
|---|---|---|
| 🌀 **风车村** | 没接触过键盘的小朋友 | 单键熟悉：屏幕显示要按的字母 + 屏幕 QWERTY 键盘高亮目标键，5 关难度层层递进 |
| ⛰️ **颠倒山** | 认识字母、会按词 | 先选模式（单词 / 拼音）→ 整词输入 + 童声念词 |
| 🌊 **伟大航路** | 想测速 / 跟课文 | 两种模式：① 1 分钟限时测速（WPM 实时）② 选一篇课文打完统计时长 |

## 怎么打开（两种方式，按需选）

### 方式 1：双击 `index.html`（推荐给孩子用）

直接双击 `D:\ClaudeCode\TypingGames\index.html`，浏览器会打开一个菜单页，点任意卡片进入游戏。

所有页面都是纯静态单文件或构建产物，已配好 `base: './'` 和 `defer` 钩子（见 `kdtype/vite.config.ts`），双击 / `file://` 都能正常加载，不需要本地服务器。

### 方式 2：开发模式（带热更新）

在 `D:\ClaudeCode\TypingGames\kdtype` 目录下：

```bash
corepack enable        # 第一次，Node 24 自带
yarn install           # 装依赖（~22 秒）
yarn dev               # 启动；端口可能是 5173/3000/3001（被占就顺延）
```

把终端打印的 URL（默认 [http://localhost:5173](http://localhost:5173)）粘到浏览器。

如果 dev 起不来报 OpenSSL 错：
```bash
set NODE_OPTIONS=--openssl-legacy-provider
yarn dev
```

## 怎么切换中英（颠倒山里）

1. 点右下角齿轮 ⚙
2. 「Language」区域选 `English` 或 `中文拼音`
3. 当前词会立刻换成对应语言的词
   - English：3 字母英文单词（默认）
   - 中文拼音：汉语拼音音节和词（ni、wo、shijie、xuexi 等）
4. 中文模式下，字体自动切换到系统中文字体（微软雅黑 / 苹方 / 思源黑体 等）

其他设置：
- 「Casing」控制英文模式的大小写（lower / UPPER / Start 首字母大写）
- 「Ignore Casing」勾选后，大小写不影响判定（默认勾选）

## 颠倒山的童声念词

`word-forest.html` 模式选择屏上有「念词声」开关（默认开）。勾选后，kdtype 内部用浏览器 **Web Speech API** 在每个新词出现时朗读：
- **单词模式**：用英语 TTS 引擎（pitch 1.3 + rate 0.9 模拟童声）
- **拼音模式**：用中文 TTS 引擎念拼音字符串（pitch 1.3 + rate 0.8），例如 "ni" 念作 "ní" 的音

支持浏览器：Chrome / Edge（推荐，系统自带中文 TTS）/ Safari。
> ⚠️ TTS 不可用或找不到中文声音时，游戏仍可正常玩，只是不发声。

## 风车村 5 关

每关同时调整 5 个维度，难度**肉眼可感**地递进：

| # | 关卡 | 大字 | 屏键 | 提示 | **键超时** | **大字淡出** | 目标 |
|---|---|---|---|---|---|---|---|
| 1 | 🏠 家键排 | 200px | 8 键 limited | ON | **不限** | 不淡出 | 12 |
| 2 | ⛰️ 加入 G H | 180px | 10 键 limited | ON | **6 秒** | 不淡出 | 16 |
| 3 | ⬆️ 顶上排 | 150px | 20 键 limited | ON | **4 秒** | 不淡出 | 24 |
| 4 | ⬇️ 底下排 | 130px | 30 键 full | OFF | **3 秒** | **1.5 秒后变淡** | 32 |
| 5 | 🎉 全字母 | 110px | 30 键 full（标点灰） | OFF | **2 秒** | **1 秒后变淡** | 40 |

- **键超时**：每个新目标键出现时启动倒计时进度条（绿→黄→红），到 0 自动换键（不算错、不扣分）。孩子要保持速度
- **大字淡出**：L4 / L5 大字在 1-1.5 秒后变 opacity 0.35，孩子必须靠**肌肉记忆**找键
- 进度存 localStorage，关闭重开接着玩。设置里可开关指头提示、按键音

## 颠倒山（kdtype 词库游戏 + 童声念词）

`word-forest.html` 模式选择屏上有「念词声」开关（默认开）。勾选后，kdtype 内部用浏览器 **Web Speech API** 在每个新词出现时朗读：
|---|---|---|
| ⏱️ **1 分钟测速** | 60 秒内正确字符数 + 错数 | 正确字符 / 5 / 1 分钟 |
| 📄 **全文计时** | 打完一整篇的总时长 + 错数 | 正确字符 / 5 / 用时分钟 |

两种模式：按错只标红、**不阻塞**（speed test 风格）；WPM 实时显示在屏幕上方；结算屏大数字 WPM + 副信息（用时 / 准确率 / 错数）；历史最佳存 localStorage。

### 怎么扩充课文

`window.PASSAGES` 数组在 `speed-canyon-passages.js` 文件里，编辑它就行：

```js
window.PASSAGES = [
  {
    id: 'gz-g5-01',              // 唯一 id（建议带版本/课号）
    title: '广州教科版五年级 · 第三课',   // 选课屏显示
    source: '课文标题',                    // 可选备注
    text: '约 100 词的课文正文。注意保留标点、空格、换行。'
  },
  // 加更多项...
]
```

> ⚠️ **版权提示**：课文原文是公开发行的教材文本，**仅供家庭 / 私人学习使用，不要公开发布到外网**。

**初始 3 篇是占位文本**（My Day / Best Friend / Four Seasons，5 年级英语阅读水平），请把 `speed-canyon-passages.js` 里的内容替换成实际课文。

## 项目结构

```
D:\ClaudeCode\TypingGames\
├── CLAUDE.md              # 项目规范（启动、约定）
├── README.md              # 本文件
├── .gitignore
├── index.html             # 菜单入口页（双击即开）
├── keyboard-village.html  # 新手小村（vanilla HTML 单文件游戏）
├── word-forest.html       # 语林奇境模式选择屏（带 TTS 开关）
├── speed-canyon.html      # 伟大航路（vanilla HTML 单文件游戏）
├── speed-canyon-passages.js  # 伟大航路课文数据（用户扩充改这文件）
└── kdtype/                # 上游仓库的克隆
    ├── package.json
    ├── src/
    │   ├── components/
    │   │   ├── Settings/  # 改了：加 Language radio
    │   │   ├── GameScreen/# 改了：加 data-lang 属性
    │   │   ├── CurrentWord/
    │   │   └── Celebration/
    │   ├── game/
    │   │   ├── constants.ts   # 改了：加 getWordPool 工厂
    │   │   ├── game.ts        # 改了：GameSettings.language + applyLanguageChange
    │   │   └── words/
    │   │       ├── three-letter-words.json ...    # 英文原版，未改
    │   │       └── pinyin-*-letter-words.json     # 新增：4 个拼音词库
    │   ├── locale/
    │   │   └── strings.ts     # 新增：双语文案
    │   ├── hooks/
    │   └── index.css          # 改了：中文字体回退 + data-lang 样式
    └── public/
        └── audio/             # 英文原版音频，未改
```

## 本地化说明（对原仓库的所有改动）

| 文件 | 改动 | 原因 |
|---|---|---|
| `src/game/words/pinyin-three-letter-words.json` | 新建 | 3 字母及以下拼音音节 |
| `src/game/words/pinyin-four-letter-words.json` | 新建 | 4 字母拼音词 |
| `src/game/words/pinyin-five-letter-words.json` | 新建 | 5 字母拼音词 |
| `src/game/words/pinyin-six-letter-words.json` | 新建 | 6 字母拼音词 |
| `src/game/words/_generate.js` | 新建 | 词库分桶生成脚本（可选工具） |
| `src/game/constants.ts` | 改 | 引入 `Language` 类型与 `getWordPool(language, maxLength)` 函数；保留 `EVENT_SOUNDS` 不变 |
| `src/game/game.ts` | 改 | `GameSettings` 增加 `language: 'en' \| 'zh-pinyin'`（默认 `'en'`）；`currentWord` 在拼音模式下强制小写；`change_setting` 事件检测语言变化时调用 `applyLanguageChange()` 重抽词池与当前词 |
| `src/locale/strings.ts` | 新建 | 中英双语 Settings 标签 |
| `src/components/Settings/Settings.tsx` | 改 | 新增 Language radio 组，标签用 `t(language)` 取双语文案 |
| `src/components/GameScreen/GameScreen.tsx` | 改 | `<div className="game">` 加 `data-lang={game.settings.language}` |
| `src/index.css` | 改 | `.game[data-lang='zh-pinyin'] .currentword` 切换到中文字体栈（微软雅黑 / 苹方 / 思源黑体 / Noto Sans CJK），字号 160px → 140px，letter-spacing 0.04em |

## 已知行为

- 拼音模式下，Casing 设置无效（拼音本身无大小写概念）
- 拼音词库是手挑的常用音节和词，不是教材全量；觉得不够用直接改 `src/game/words/pinyin-*-letter-words.json`，加新词无需改代码
- 字体没做自托管：英文 Itim 走 Google Fonts CDN（首次访问需联网）；中文走系统字体（Windows 11 自带微软雅黑，无需联网）
- 切语言时，当前词会被新语言的随机词替换并淡入；词池用完会自动重置整池

## 致谢

- 原项目 [kdtype](https://github.com/steveruizok/kdtype) by [Steve Ruiz](https://twitter.com/steveruizok)，MIT 协议
- 本仓库在原项目基础上加了中英切换，未做其他功能改动

## 验证清单

启动后手动跑一遍：

- [ ] 默认进入页面看到英文 3 字母单词
- [ ] 键入完整单词 → 蓝色 + 旋转 + 纸屑
- [ ] 故意按错 → 字母不变（无声音是设计如此）
- [ ] 单词完成后再按任意键 → 下一个词
- [ ] 右下齿轮 → Settings 面板能弹出
- [ ] Language 切到「中文拼音」→ 词换成拼音
- [ ] 拼音模式下输入完整词 → 应正常完成
- [ ] 切回 English → 词变回英文
- [ ] 退出后再 `yarn dev` → 状态重置（无持久化）
