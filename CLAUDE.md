# TypingGames 项目规范

## 项目目标
一个给小学生练打字的网页游戏。基于 [kdtype](https://github.com/steveruizok/kdtype)（MIT, Steve Ruiz）克隆 + 加中英切换。

## 工作目录约定
- `D:\ClaudeCode\TypingGames\` 是项目根
- `kdtype/` 是上游仓库的克隆目录。所有源码改动都在这个子目录里进行
- 不在 `kdtype/` 里提交 `.git` 之外的任何额外元数据文件
- 项目根只放：CLAUDE.md（规范）、README.md（中文使用说明）、.gitignore、**index.html**（菜单入口页）、**keyboard-village.html**（单文件游戏「风车村」）、**word-forest.html**（颠倒山模式选择屏）、**speed-canyon.html**（单文件游戏「伟大航路」）、**speed-canyon-passages.js**（伟大航路课文数据）
- `kdtype/dist/` 是构建产物，可删除后用 `yarn build` 重建；已被项目根 `index.html` 引用

## 包管理
- 用 **corepack 启用 yarn 1**（不要全局 `npm i -g yarn`，corepack 是 Node 24 自带的）
  ```
  corepack enable
  ```
- 保留 `kdtype/yarn.lock`，不要删
- 不跑 `yarn prepare`（husky v8 pre-commit 钩子与 Node 24 不兼容，我们不做代码门禁）
- 优先用 `yarn` 命令，不用 `npm`，避免依赖树漂移

## 启动
```
cd kdtype
corepack enable        # 第一次
yarn install
yarn dev               # 默认 http://localhost:5173；如果 5173 被占会顺延到 3000
```

如果 dev 起不来、报 `ERR_OSSL_EVP_UNSUPPORTED`：
```
export NODE_OPTIONS=--openssl-legacy-provider
yarn dev
```
（Windows 用 `set NODE_OPTIONS=--openssl-legacy-provider`）

## 构建产物
`yarn build` 出来的 `kdtype/dist/` 是**可以直接双击打开**的，不依赖本地服务器。三个关键点（都在 `kdtype/vite.config.ts`）：

1. `base: './'` —— 构建产物的 asset 路径全部用相对路径（`./assets/...`），否则 file:// 下解析成 `/assets/...` 找不到文件
2. inline 插件 `stripModuleType` —— build 时把 `<script type="module">` 替换成 `<script defer>`。**不能只剥 type**：`type="module"` 隐含 defer，剥了之后脚本变成同步执行，`<div id="root">` 还没解析完就跑了 `getElementById('root')`，返回 null，React 抛 #299。换成 `defer` 保留「HTML 解析完后再执行」的语义，React 能找到 root
3. 这两招搭配解决：**base: './' 解决资源找不到；defer 解决「Chromium 拒绝 file:// module 脚本」+ 保留 defer 语义**

**前提**：当前 bundle 是 Vite 产出的 IIFE 自包含产物（无 top-level import / 动态 import）。如果未来切到 code-split 或加动态 import，这套 hack 会失效，需重新评估。

## 技术栈
- **kdtype 子项目**：React 18 + Vite 2.9 + TypeScript 4.6 + MobX 6（`@observable` / `@action` / `@computed` 装饰器语法，需 `experimentalDecorators: true`）+ Radix UI + react-confetti
- **keyboard-village.html（项目根）**：vanilla HTML + CSS + JS，无构建、无依赖。Web Audio API 生成按键音，`<canvas>` 撒花，localStorage 存进度
- **word-forest.html（项目根）**：vanilla HTML + CSS + JS 模式选择屏（单词 / 拼音），带 TTS 念词开关
- **speed-canyon.html（项目根）+ speed-canyon-passages.js（数据）**：vanilla HTML + CSS + JS。两种模式（1 分钟测速 / 全文计时），WPM 实时统计，localStorage 存历史最佳

## 代码约定
- kdtype 子项目用路径别名 `~` → `src/`
- kdtype 样式用 `src/index.css` + 内联 className，不引入 Tailwind 等新依赖
- kdtype 新增字符串放 `src/locale/strings.ts`（中英双键），不直接硬编码到组件
- kdtype 新增词库放 `src/game/words/*.json`，命名 `pinyin-{N}-letter-words.json`
- keyboard-village / word-forest / speed-canyon 都是单文件游戏，所有 CSS / JS 都内联在该 HTML 里
- speed-canyon 课文数据放独立 JS 文件（`<script src>` 加载，file:// 友好），用户扩充只动 `speed-canyon-passages.js`
- kdtype 模式入口：word-forest.html 选模式后跳 `kdtype/dist/index.html?lang=zh-pinyin|en`；kdtype `src/game/game.ts` 的 `getInitialLanguage()` 读 URL 参数初始化 `settings.language`
- TTS 念词：`kdtype/src/hooks/useWordSpeech.ts` 监听 `state='word_spelling'` 时调用 `speechSynthesis.speak()`，pitch 1.3 + rate 0.8-0.9 模拟童声；开关存 `localStorage.word-forest-settings-v1.ttsEnabled`（word-forest 入口与 kdtype 共享）

## 验证
改完后必须手动跑通：
1. 双击 `D:\ClaudeCode\TypingGames\index.html` 打开菜单
2. 第一张卡（🌀 风车村）→ 跳到 `keyboard-village.html`，看到家键排 8 个键
3. 第二张卡（⛰️ 颠倒山）→ 跳到 `word-forest.html`，选「单词」或「拼音」→ 跳到 kdtype
4. kdtype 进入后默认应该是所选模式（右下齿轮能改语言）；新词出现时听到童声念
5. 第三张卡（🌊 伟大航路）→ 跳到 `speed-canyon.html`，看到 2 个模式卡片
6. 点 ⏱️ 1 分钟测速 → 进入游戏屏，大倒计时 01:00，按键推进
7. 60s 后结算：WPM / 准确率 / 用时 / 错误数
8. 返回菜单 → 点 📄 全文计时 → 选第一篇 → 开始 → 模拟打完 → 结算
9. 在 keyboard-village 中按 F 键 → 进度 +1，目标换下一个；L1 大字 200px 屏键 8 个 → L5 大字 110px 屏键全键盘且指头提示 OFF
10. 完成 12 次 → 撒花 + 「下一关」按钮 → 关卡 2 显示 G H 加入（每关梯度见 README 关卡表）
11. （可选）`cd kdtype && yarn dev` → http://localhost:5173 看 dev 模式是否还正常

## 改动记录
- kdtype 子项目对原仓库的所有改动记录在 `README.md` 的「本地化说明」一节
- keyboard-village / word-forest / speed-canyon / speed-canyon-passages.js 都是项目根新文件
- kdtype 子项目 2026-06 之后新增的改动：src/hooks/useWordSpeech.ts、src/components/GameScreen/GameScreen.tsx 调 hook、src/game/game.ts 读 URL 参数
- launcher index.html 三张卡分别指向：keyboard-village.html / word-forest.html / speed-canyon.html

## 不做的事
- 不升级 Vite / TypeScript / MobX（除非 dev 起不来）
- 不加测试（上游也只有一个 mount test，没价值）
- 不部署、不发到任何公开地址
- 不改 `kdtype/src/game/diagram.tldr`（上游 tldraw 设计图）
- keyboard-village / word-forest / speed-canyon 不引框架（vanilla JS 就够），不引第三方 confetti 库（自己 canvas 写）
- speed-canyon 不引第三方测速 / 输入法 SDK
- speed-canyon 不做多用户排行 / 服务端同步
- TTS 不引第三方库（Web Speech API 够用）；不预录音频（词库扩展不友好）
