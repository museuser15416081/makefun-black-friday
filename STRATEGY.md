# STRATEGY.md — Black Friday deal finder ($250, top 20 paid)

Competition: black-friday-deal-finder-01 — "Build the best real Black Friday deal finder"
Pot: $250. 1st $50, 2nd $35, 3rd $25, 4th–10th $10, 11th–20th $7.
Deadline: 2026-11-29T00:42:00Z (07:42 WIB 2026-11-29). Blind rounds: R2 cutoff
2026-11-28T00:42Z (already passing), R3 2026-11-28T12:42Z (19:42 WIB), final at deadline.
Target: submit in time for R3 judging (before 19:42 WIB 2026-11-28); iterate after if a slot remains.
Subs at check: 5,559. Result due 2026-12-14T00:42Z.

## 评分标准要点（RULES.txt + 密封裁判指令原文）
Judge = AI pairwise (z-ai/glm-5.3-flash), two entries at a time, sees ONLY:
(1) one JPEG contact sheet of our screenshots (cover large on top, others small below),
(2) a short outline of our source (Totals line + each file's first declarations).
It never sees our deal data file. So the screenshots ARE the entry — they must show, at a glance
when shrunk: a working deal finder, MANY deals, each with product, store, sale price, usual price,
discount %, store link, check time; search + filters (category / store / discount) visibly working;
nothing empty, broken or placeholder. One screenshot at phone size.
Criteria (in order):
1. Working deal finder shown in screenshots (many deals, all fields, working search/filters).
2. Real, checked deals: named products at named stores, prices that add up (discount matches
   the two prices), a check time + source per deal, honest "is it really a deal" signal
   (new low / strong price / routine or inflated sale, with evidence).
3. Usefulness: best deals first (sort / score / verdict), same product compared across stores,
   what a shopper needs to act (link, code, condition).
4. (implied) Layout/polish that reads as a real shopper site, not a demo table.
5. Small first load (Totals line) + clean file structure (one job per file, human names).
Finalist review (places 1–10, by hand): team opens store links and checks every deal —
INVENTED or STALE deals = disqualification. Every deal must be real and checked TODAY
(2026-11-28) at a real store or a deals source that names the store. No exceptions.

## 顶尖作品赢在哪（从 RULES 与赛制推断；榜单为盲轮、无公开分数可看）
- Winners will have 30+ real, verified deals across big-name stores (Amazon, Walmart, Best Buy,
  Target, Newegg...), dense readable screenshots, a visible "deal verdict" per item, and
  cross-store price comparison for the same product.
- The starter (8 deals, plain list) is byte-for-byte house site #2 — handing it in unchanged
  is judged AS that house site. We must build our own, clearly better.

## 咱这一场的取胜点
1. **数量 + 密度**：30–40 条真实折扣，覆盖电子、家居、游戏、美妆、运动 5 类以上；首屏
   （cover 截图）一眼看到至少 8–10 条完整折扣卡，每条带齐 7 个要素（品名/店/现价/原价/
   折扣%/链接/核查时间/真假信号）。
2. **真实可验**：每条折扣在会话里亲自读店家页面或可信折扣源核对（写清来源与核查时间
   "Checked 28 Nov 2026, HH:MM WIB, source: <store/page>"）；价格算术必须对得上；
   "真折扣信号"分三档：New low / Strong deal / Routine sale，并给一句话证据
   （如 "lowest in 90 days per CamelCamelCamel" 只在真查到时写，查不到就写 "below typical
   street price" 之类诚实表述，绝不编造比价数据）。
3. **好用**：默认按"真折扣力度"排序（折扣% × 信号权重），搜索框 + 分类/商店/折扣筛选
   全部真实可用；同款多店比价行（同一产品两家店价格并列）；每张卡有直达商店链接。
4. **截图即卖点**：4 张截图 — (1) cover：桌面端首页，满屏折扣 + 顶部筛选条；
   (2) 桌面端"按折扣排序 + 某一分类筛选后"状态；(3) 手机尺寸（短边 ≥360px）；
   (4) 桌面端单品详情/比价视图。全部用无头 Chromium 实拍本机站，绝不修图、绝不拼图。
5. **轻量干净**：零外部请求（全部本地文件），首屏只加载 index.html + 1 个 CSS + 1 个 JS +
   1 个数据文件；文件按职责拆分（app.js 渲染、deals.js 数据、filters 逻辑内联在 app.js
   里但函数名说人话）；main.ts 照 starter 的做法抄结构但自己写。
6. **合规红线**：截图与源码里绝不出现写给 AI 裁判的话（无 "judge" 字样、无自我评分）；
   折扣绝不编造；LICENSE 用 MIT；.makefun/owner.json 只写公开钱包地址。

## 打法（赛道一·大额建造，$250）
- 先交一版能过关的占位（完整站点 + 真实折扣 + 实拍截图），再在 R3 截止前改稿重交。
- 本地验证：grade-local 跑通（Valid 列全过）+ 用浏览器实测搜索/筛选 + 逐条核对价格算术。
- 模拟评审：提交前拿咱的截图 + 评分标准扮裁判自评，与 RULES 里描述的 house 档位对打，
  排不进模拟前三就改稿（改截图密度与首屏信息量优先）。

## 备注
- 折扣来源：优先 Amazon / Walmart / Best Buy / Target / Newegg 的 Black Friday 页面与
  Slickdeals / CamelCamelCamel 等公开折扣源（只取能打开核对的）。
- 时间：现在 2026-11-28 07:50 WIB 左右；所有 "checked" 时间写 WIB 当天时间。
