# IMAGES-TO-GRAB — Joiin Review（中文版）

> 通用硬规则：
> 1. **图中 100% 英文，零中文字符**（中英文版本共用同一套图）。
> 2. 禁止 AI 生成带文字/数字/价格的图。需要精确数字 → 用真实截图或 HTML 排版截图。
> 3. 真实截图优先；AI 氛围图仅作无文字装饰兜底。
> 4. 真实截图必须脱敏：遮掉邮箱、公司名、人名、头像、客户标识。
> 5. **决策树 / 流程图永远不配图**——正文已用文字写清决策逻辑，此处不设该槽位。
> 6. 正文已用表格/列表枚举过的内容，图片不得再逐条罗列同样文字。

统一视觉：Joiin 官网为浅色界面 + 深蓝/青绿主色，截图保持官网原风格即可，不要换配色。

**水印处理（重要）**：feature.png 与 verdict.png 左/右上角有 `#3 Scroll "into view"` 水印标签，**必须裁掉**再交付到 `public/saas/joiin/`。intro.mp4 也请确认无水印片段。

---

## 01-intro.mp4（本地视频）

- **位置**：问题式开头之后、TL;DR 之前
- **内容**：Joiin 集团合并 / 仪表盘 / 多实体 → 一张合并报表 的演示视频（替代原 intro 截图）
- **类型**：`local video`（由用户提供的 mp4，无需重新截图）
- **来源**：`C:\Users\Holive Hu\Desktop\Trae\intro.mp4`（已复制到 `Reviews/saas/joiin/imgs/01-intro.mp4`，编译时再拷到 `public/saas/joiin/intro.mp4`）
- **处理**：发布前确认视频无水印片段；若有 `#3 Scroll "into view"` 之类的画面，**剪掉那段**或用 ffmpeg 加马赛克
- **占位写法**（md 已用）：
  `<video src="imgs/01-intro.mp4" controls style="width:100%;max-width:720px;border-radius:12px;display:block;margin:24px 0;"></video>`
- **语言**：视频内如有英文/数字字幕/界面文字可直接保留；不要额外叠加中文文字

---

## 02-feature.png

- **位置**：「逐项拆解」第 2 节 Report Packs 之后
- **内容**：Report Packs 编辑面板 + 品牌化封面样张（深色界面、页面布局、配色设置）
- **类型**：`real official site screenshot`
- **取图来源**：已抓到 `Trae\feature.png`，**已复制到 `Reviews/saas/joiin/imgs/02-feature.png`**
- **登录墙**：`no`
- **脱敏 / 水印**：左上角 `#3 Scroll "into view"` 水印**必须裁掉**再交付；示例公司名"Joe in"等若为虚构可保留
- **语言**：`100% English, zero Chinese`

---

## 03-pricing.png

- **位置**：「竞品横评」段落的定价表之后
- **内容**：Joiin 官网定价页的**真实截图**——公司数选择器切到 **10**、Monthly、USD 视图；显示 Core $122 / Pro $130 / Max $144
- **类型**：`real official site screenshot`（**不要**用 G2/Capterra 的定价截图，**不要** AI 生成）
- **取图来源**：已抓到 `Trae\pricing.png`，**已复制到 `Reviews/saas/joiin/imgs/03-pricing.png`**——直接来自 https://www.joiin.co/pricing/
- **登录墙**：`no`
- **脱敏 / 水印**：无需脱敏（无水印）
- **语言**：`100% English, zero Chinese`
- **核对**：截图上的数字必须与正文表格一致（10 家 = $122/月 / Pro $130 / Max $144）。若官网调价，请同步更新正文定价表与抓取日期
- **教训（已写进正文）**：抓价格前务必先把官网的「公司数」滑块切到你要估算的档位，再截图、再写稿——这是上一稿抓成 1 家公司月付价格、被打脸的原因

---

## 04-verdict.png

- **位置**：「最终结论」段落之后
- **内容**：Joiin 官网"全球搜索 + 交易下钻"功能介绍页——从合并数字下钻到 Xero 单笔交易（体现 "consolidated → drill-down" 这条主线）
- **类型**：`real official site screenshot`
- **取图来源**：已抓到 `Trae\verdict.png`，**已复制到 `Reviews/saas/joiin/imgs/04-verdict.png`**
- **登录墙**：`no`
- **脱敏 / 水印**：右上角 `#3 Scroll "into view"` 水印**必须裁掉**再交付；交易明细里的对方公司名、金额若属真实客户需打码
- **语言**：`100% English, zero Chinese`
- **禁止**：不要做成"选 Joiin 还是选 Fathom"的决策图/分支图——决策逻辑已写在正文「决策推导」段，不重复成图