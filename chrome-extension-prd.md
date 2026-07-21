# Electri Terminal Chrome Extension PRD

## 1. 文档信息

- 产品名称：Electri Terminal Selection Calculator Chrome Extension
- 产品形态：Chrome 浏览器插件
- 文档版本：v0.1
- 参考页面：
  - 本地页面：http://localhost:3000/selection-guide
  - 线上页面：https://electriterminal.com/selection-guide
- 页面核心主题：Terminal Type, Insulation & Stud Size Selection Guide
- 目标用户：端子采购、线束工程师、电气工程师、销售工程支持、B2B 客户选型人员

## 2. 背景与问题

Electri Terminal 现有 selection-guide 页面已经提供了端子选型所需的工程参考信息，包括端子类型代码、绝缘结构、颜色与线径范围、螺柱与孔径尺寸、AWG 与 mm2 换算参考。

但实际选型场景中，用户经常不在官网页面内工作，而是在客户邮件、PDF、BOM、采购表、竞品网页或工程图纸页面中查找规格。用户需要频繁在 AWG、mm2、inch、mm、stud size、hole size、terminal code 之间切换，当前流程容易出现以下问题：

- 需要反复打开 selection-guide 页面查表。
- AWG/mm2、螺柱 inch/mm、孔径尺寸换算分散，效率低。
- 用户只知道线径或螺柱尺寸时，难以快速反推出推荐端子范围。
- 销售和工程支持在回复客户时，缺少一个可复制的标准化选型结果。

因此需要一个轻量 Chrome 插件，把 selection-guide 的核心工程参考能力转化为随手可用的端子尺寸与单位计算工具。

## 3. 产品定位

该插件不是完整产品目录，也不是最终规格书替代品，而是一个浏览器内的工程参考计算器。

一句话定位：

在任意网页中快速完成端子线径、AWG/mm2、螺柱孔径、绝缘颜色范围和基础端子类型的选型参考，并一键复制结果。

## 4. 产品目标

### 4.1 业务目标

- 提升 Electri Terminal selection-guide 的工具化价值。
- 让用户在站外工作场景中也能接触 Electri Terminal 品牌。
- 增加用户回到官网搜索产品或提交 RFQ 的入口。
- 降低销售与工程支持的重复查表成本。

### 4.2 用户目标

- 快速输入 AWG 或 mm2，获得对应线径范围、颜色代码、参考电流。
- 快速输入 stud size 或 hole size，获得匹配的螺柱与孔径参考。
- 快速查看端子类型代码和绝缘代码含义。
- 从网页选中文本后，一键识别其中可能的线径、AWG、螺柱尺寸。
- 生成可复制的选型说明，用于邮件、报价、BOM 备注。

### 4.3 MVP 成功指标

- 用户能在 10 秒内完成一次 AWG/mm2 或 stud/hole 查询。
- 关键换算结果支持复制。
- 主要计算能力可离线使用。
- 点击插件内官网入口可跳转到 selection-guide、产品分类或 RFQ 页面。

## 5. 用户角色

### 5.1 电气工程师

需要根据线径、额定电流、螺柱尺寸快速判断端子候选范围。

### 5.2 采购与销售支持

需要把客户给出的 AWG、mm2、螺丝规格转换为可沟通的端子选型描述。

### 5.3 线束/装配工程人员

需要确认孔径是否适配实际 fastener，避免螺柱与端子舌片孔径不匹配。

### 5.4 海外客户

习惯使用 AWG、inch、stud size，需要与 metric 规格快速互转。

## 6. 使用场景

### 场景 A：AWG 转 mm2

用户在客户邮件中看到 "AWG 10"。打开插件后输入 AWG 10，插件返回：

- 线径范围：2.63-6.64 mm2
- 颜色代码：Yellow
- 最大参考电流：48 A
- 建议下一步：确认端子类型、绝缘结构、螺柱尺寸

### 场景 B：mm2 反查颜色与 AWG

用户输入 8 mm2，插件返回：

- 落入范围：6.64-10.52 mm2
- 对应 AWG：8
- 颜色代码：Red
- 最大参考电流：62 A

### 场景 C：螺柱与孔径匹配

用户输入 stud size #10 或 5 mm，插件返回：

- Stud size：#10 / 5.0 mm
- Hole size：5.3 mm / .209 inch
- 风险提示：避免孔径过大造成紧固松动

### 场景 D：网页选中文本识别

用户在任意网页选中 "M6 ring terminal for 10 AWG cable"，点击右键菜单 "Calculate with Electri Terminal"，插件识别：

- 10 AWG
- M6 / 1/4 inch 附近螺柱尺寸候选
- ring terminal 场景

插件展示可复制的参考结果。

### 场景 E：快速复制选型说明

用户完成一次查询后点击复制：

`Reference selection: AWG 10, 2.63-6.64 mm2, Yellow color code, max current 48 A. Verify terminal form, insulation code, and stud/hole size before final specification.`

## 7. MVP 范围

### 7.1 包含功能

1. Popup 主面板
   - 打开插件后显示计算器。
   - 默认展示最近一次使用的 Tab。
   - 支持英文界面，预留中文扩展。

2. AWG/mm2 换算与线径范围匹配
   - 支持 AWG 输入，例如 `10`、`AWG 10`、`1/0`、`26-22`。
   - 支持 mm2 输入，例如 `6 mm2`、`10.5mm²`。
   - 返回颜色代码、线径范围、最大参考电流、备注。

3. Stud size / hole size 查询
   - 支持输入 inch stud size，例如 `#10`、`1/4"`、`5/16`。
   - 支持输入 metric stud size，例如 `5 mm`、`M5`、`M6`。
   - 返回 stud size、hole size mm、hole size inch。

4. 端子类型代码速查
   - 支持查看常见端子类型及代码：
     - Ring Terminals / R
     - Spade Terminals / S
     - Hook Terminals / H
     - Blade Terminals / DB
     - Pin Terminals / PT
     - Female Disconnects / FD
     - Butt Connectors / B
     - Cord End Terminals / E
   - MVP 可采用搜索下拉列表，不做复杂产品筛选。

5. 绝缘结构代码速查
   - NY：Nylon Insulated - Single Crimp
   - D：Vinyl Insulated - Double Crimp
   - V：Vinyl Insulated - Single Crimp
   - NB：Non-Insulated with Brazed Seam
   - N：Non-Insulated - Butted Seam
   - VE：PVC Insulated with Easy Entry Sleeve
   - FD：PC Insulated - Double Crimp
   - NYD：Nylon Insulated - Double Crimp

6. 一键复制结果
   - 复制完整工程参考描述。
   - 复制单个数值，例如 hole size、wire range。

7. 官网入口
   - 打开 selection-guide。
   - 打开产品搜索页。
   - 打开 RFQ 页面。

8. 右键菜单
   - 用户选中文本后，可从 Chrome context menu 发送到插件解析。

### 7.2 暂不包含功能

- 不做完整 SKU 推荐。
- 不做价格、库存、交期查询。
- 不做登录系统。
- 不做客户数据同步。
- 不做工程标准强制判定。
- 不替代产品 datasheet 或最终规格确认。

## 8. 功能需求

### 8.1 Popup 信息架构

插件 Popup 建议宽度 380-420 px，高度 560-640 px。

顶部区域：

- Logo / Electri Terminal
- 当前模式切换：
  - Wire
  - Stud
  - Type
  - Insulation

主体区域：

- 输入框
- 单位/类型选择控件
- 结果卡片
- 复制按钮
- 风险提示

底部区域：

- Selection Guide
- Search Products
- Request Quote

### 8.2 Wire 计算器

输入：

- AWG 值
- mm2 值
- 可接受带单位文本

处理逻辑：

- 如果输入含 `AWG`，优先按 AWG 匹配。
- 如果输入含 `mm2`、`mm²`、平方毫米，按 mm2 区间匹配。
- 如果只有数字：
  - 在 Wire tab 中默认按 mm2 处理。
  - 用户可手动切换输入类型。

输出字段：

- AWG
- Wire size range
- Color code
- Max current
- Notes
- Disclaimer

边界处理：

- 如果 mm2 落入多个范围，展示全部候选。
- 如果输入低于 0.10 mm2 或高于 60.57 mm2，提示超出 MVP 稳定范围。
- 大于等于 76.28 mm2 的大导体尾段不进入主匹配表，提示需人工确认。

### 8.3 Stud 计算器

输入：

- Stud inch：`#2`、`#10`、`1/4"`、`3/8"`
- Metric：`M3`、`M5`、`6 mm`
- Hole size：`5.3 mm`、`.209 inch`

处理逻辑：

- 直接匹配 stud size。
- Metric 输入优先匹配 stud size mm。
- Hole size 输入允许查找最接近的孔径候选。

输出字段：

- Stud size inch
- Stud size mm
- Hole size mm
- Hole size inch
- Assembly note

风险提示：

- Stud size 是 fastener 直径。
- Hole size 是端子舌片开孔。
- 应控制孔径间隙，避免振动导致紧固风险。

### 8.4 Type 速查

输入：

- 端子名称关键词，例如 ring、spade、disconnect。
- 类型代码，例如 R、S、FD、FDF。

输出字段：

- Terminal type
- Code
- Insulation code reference
- Wire size reference
- Size reference
- Tongue width reference

### 8.5 Insulation 速查

输入：

- 绝缘代码，例如 NY、D、V、NYD。
- 材料关键词，例如 nylon、vinyl。

输出字段：

- Crimp type
- Code
- Material
- Temperature rating
- Short usage note

### 8.6 Context Menu 解析

菜单名称：

- `Calculate with Electri Terminal`

触发条件：

- 用户在网页中选中文本。

处理逻辑：

- 从 selectionText 中提取可能的 AWG、mm2、M-size、inch stud、terminal type 关键词。
- 打开插件结果页或侧边 panel。

MVP 可先打开 popup/extension page 并填入解析结果。

### 8.7 复制与导出

复制格式：

- 简洁格式：单行结果。
- 工程说明格式：包含确认提醒。

示例：

`AWG 8 corresponds to 6.64-10.52 mm2, Red color code, max current 62 A. Confirm terminal form, insulation, and stud/hole compatibility before final selection.`

## 9. 数据需求

### 9.1 Wire range 数据

| Color | Wire Size Range (mm2) | AWG | Max Current (A) | Notes |
|---|---:|---:|---:|---|
| Yellow | 0.10-0.40 | 26-22 | 9 | Small-gauge insulated range |
| Red | 0.25-1.65 | 20 | 12 | - |
| Blue | 1.04-2.63 | 18 | 17 | - |
| Black | 2.63-4.60 | 16 | 19 | - |
| Black | 2.63-4.60 | 14 | 27 | - |
| Yellow | 2.63-6.64 | 12 | 37 | - |
| Yellow | 2.63-6.64 | 10 | 48 | - |
| Red | 6.64-10.52 | 8 | 62 | - |
| Blue | 10.52-16.78 | 6 | 88 | - |
| Yellow | 16.78-26.66 | 4 | 115 | - |
| Red | 26.66-42.42 | 2 | 160 | - |
| Blue | 42.42-60.57 | 1/0 | 215 | Largest stable range retained in the main table |

### 9.2 Stud / hole 数据

| Stud Size (inch) | Stud Size (mm) | Hole Size (mm) | Hole Size (inch) |
|---|---:|---:|---:|
| #2 | 2.0 | 2.2 | .087 |
| #3 | 2.5 | 2.7 | .106 |
| #4 | 3.0 | 3.2 | .126 |
| #6 | 3.5 | 3.7 | .146 |
| #8 | 4.0 | 4.3 | .169 |
| #10 | 5.0 | 5.3 | .209 |
| 1/4" | 6.0 | 6.4 | .252 |
| 5/16" | 8.0 | 8.4 | .331 |
| 3/8" | 10.0 | 10.5 | .413 |
| 7/16" | 11.0 | 11.5 | .453 |
| 1/2" | 12.0 | 13.0 | .512 |
| 9/16" | 14.0 | 15.0 | .591 |
| 5/8" | 16.0 | 17.0 | .669 |
| 11/16" | 18.0 | 19.0 | .748 |
| 3/4" | 20.0 | 21.0 | .827 |
| 7/8" | 22.0 | 23.0 | .906 |
| 15/16" | 24.0 | 25.0 | .984 |

### 9.3 Terminal type 数据

| Terminal Type | Code | Insulation Code Ref | Wire Size Ref | Size Ref | Tongue Width Ref |
|---|---|---|---:|---|---:|
| Ring Terminals | R | NYD | 1.25 | - | 3.7 |
| Spade Terminals | S | D | 2 | - | 4 |
| Hook Terminals | H | NY | 5.5 | - | 5 |
| Blade Terminals | DB | E | 0.2 | - | 6 |
| Pin Terminals | PT | V | 1.25 | - | 10 |
| Female Disconnects | FD | NYD | 5.5 | 250 | - |
| Female Disconnects - Fully Insulated | FDF | NYD | 2 | 250 | - |
| Flag Female Disconnects | FLD | NYD | 1.25 | 250 | - |
| Closed End Connectors | CE | - | 1.25 | - | - |
| Butt Connectors | B | V | 2 | - | - |
| Cord End Terminals | E | - | 75 | 12 | - |
| Double Line Cord End Terminals | TE | - | 10 | 08 | - |

### 9.4 Insulation 数据

| Crimp Type | Code | Material | Temperature Rating |
|---|---|---|---|
| Nylon Insulated - Single Crimp | NY | Nylon | 105 C |
| Vinyl Insulated - Double Crimp | D | Vinyl | 75 C |
| Vinyl Insulated - Single Crimp | V | Vinyl | 75 C |
| Non-Insulated with Brazed Seam | NB | None | - |
| Non-Insulated - Butted Seam | N | None | - |
| PVC Insulated with Easy Entry Sleeve | VE | PVC | - |
| PC Insulated - Double Crimp | FD | PC | - |
| Nylon Insulated - Double Crimp | NYD | Nylon | - |

## 10. 计算规则

### 10.1 mm2 区间匹配

- 若输入值满足 `min <= value <= max`，视为匹配该区间。
- 区间重叠时全部展示，并优先展示更接近标准 AWG 的项。
- 对 2.63 mm2 这类边界值，允许同时命中相邻区间，但 UI 需要标注 `boundary match`。

### 10.2 AWG 匹配

- AWG 可为单值：`20`、`18`、`10`。
- AWG 可为范围：`26-22`。
- AWG 可为带斜线规格：`1/0`。
- 输入 `0` 不等于 `1/0`，需要提示用户选择正确规格。

### 10.3 inch/mm 换算

- 常规单位换算：
  - `1 inch = 25.4 mm`
  - `1 mm = 0.0393701 inch`
- 插件中的 stud/hole 查询优先使用 selection-guide 的查表值，而不是纯公式计算值。
- 纯公式换算作为辅助工具显示，避免覆盖标准孔径表。

### 10.4 文本解析

推荐正则方向：

- AWG：`/(AWG\\s*)?(\\d+\\/0|\\d+(-\\d+)?)/i`
- mm2：`/(\\d+(\\.\\d+)?)\\s*(mm2|mm²|sq\\.?\\s*mm)/i`
- Metric stud：`/M\\s*(\\d+(\\.\\d+)?)/i`
- Inch fraction：`/(\\d+\\/\\d+)\\s*(in|inch|")?/i`
- Screw number：`/#\\s*\\d+/`

## 11. UX 要求

### 11.1 设计原则

- 工具感强，避免营销页式布局。
- 信息密度适中，结果优先。
- 结果中的关键数值要明显。
- 颜色代码应使用实际色块辅助识别。
- 所有结果都应可复制。

### 11.2 主要状态

- Empty：显示输入框和示例 chip。
- Valid result：显示匹配结果。
- Multiple results：显示多个候选，并标记原因。
- Out of range：提示超出稳定参考范围。
- Invalid input：提示支持的输入格式。

### 11.3 示例输入 chip

- AWG 10
- 6 mm2
- #10
- M6
- 1/4"
- Ring terminal
- NYD

## 12. 技术方案建议

### 12.1 Chrome Extension 版本

- Manifest V3

### 12.2 主要模块

- `manifest.json`
- `popup.html`
- `popup.js`
- `background.js`
- `data/wire-ranges.json`
- `data/stud-sizes.json`
- `data/terminal-types.json`
- `data/insulation-types.json`
- `lib/parse-input.js`
- `lib/calculators.js`

### 12.3 权限

MVP 建议最小权限：

- `contextMenus`
- `storage`
- `clipboardWrite`

说明：

- `contextMenus` 用于选中文本后解析。
- `storage` 用于保存最近查询和用户偏好单位。
- `clipboardWrite` 用于复制选型计算结果。

### 12.4 离线能力

- 所有核心计算数据内置在 extension package。
- 官网跳转、RFQ、产品搜索需要网络。

### 12.5 数据更新

MVP：

- 跟随插件版本发布更新内置 JSON。

后续版本：

- 可从 Electri Terminal 官网拉取带版本号的 JSON 数据。
- 数据更新需有 fallback，不能影响离线计算。

## 13. 隐私与安全

- 默认不收集用户输入内容。
- 右键菜单只处理用户主动选中的文本。
- 不上传网页内容。
- 不读取页面 DOM 中未选中的内容。
- 若未来加入 analytics，只记录匿名事件，不记录规格输入原文。

## 14. 非功能需求

- Popup 首次打开时间：小于 500 ms。
- 单次计算响应：小于 100 ms。
- 支持 Chrome 最新稳定版。
- 支持英文 UI，代码层预留 i18n。
- 数据计算应有单元测试覆盖。
- 结果文案需明确标注：仅作工程参考，最终选型需确认产品规格书。

## 15. 验收标准

### 15.1 Wire 验收

- 输入 `AWG 10`，返回 Yellow、2.63-6.64 mm2、48 A。
- 输入 `8 mm2`，返回 Red、AWG 8、6.64-10.52 mm2、62 A。
- 输入 `70 mm2`，提示超出稳定主表范围。

### 15.2 Stud 验收

- 输入 `#10`，返回 5.0 mm stud、5.3 mm hole、.209 inch hole。
- 输入 `M6`，返回 1/4"、6.0 mm stud、6.4 mm hole。
- 输入 `10.5 mm hole`，返回 3/8"、10.0 mm stud。

### 15.3 Type 验收

- 输入 `ring`，返回 Ring Terminals / R。
- 输入 `FD`，返回 Female Disconnects 相关候选。

### 15.4 Insulation 验收

- 输入 `NY`，返回 Nylon Insulated - Single Crimp、Nylon、105 C。
- 输入 `D`，返回 Vinyl Insulated - Double Crimp、Vinyl、75 C。

### 15.5 Context menu 验收

- 用户选中 `AWG 10 with #10 stud` 后点击右键菜单，插件展示 wire 与 stud 两组结果。

## 16. 版本规划

### V0.1 / MVP

- Popup 计算器
- AWG/mm2 查询
- Stud/hole 查询
- Type/insulation 速查
- 一键复制
- 官网入口

### V0.2

- Context menu 文本解析
- 最近查询历史
- 中英文切换
- 更多 AWG 标准换算表

### V0.3

- 与 electriterminal.com 产品搜索联动
- 根据结果生成产品搜索 URL
- RFQ 草稿填充

### V1.0

- 完整选型流程：terminal form + insulation + wire + stud
- 生成可分享的 selection summary
- 可选远程数据更新

## 17. 风险与开放问题

### 17.1 数据边界

当前 selection-guide 明确说明主表仅保留到 60.57 mm2 的稳定区间，大导体尾段数据待审查。插件需要沿用这个边界，避免给出过度确定的结果。

### 17.2 AWG 与 mm2 标准差异

不同标准表可能存在小数差异。插件 MVP 应优先使用 Electri Terminal selection-guide 的范围数据，并把纯公式换算作为辅助说明。

### 17.3 最终规格责任

插件必须明确提示：结果仅用于工程参考，最终型号仍需按产品 datasheet、客户应用条件和认证要求确认。

### 17.4 产品目录联动

是否需要从计算结果直接推荐具体 SKU，需要后续确认产品数据结构、命名规则和库存/认证信息是否完整。

## 18. 推荐默认文案

短免责声明：

`Reference only. Confirm final terminal selection against the product specification sheet.`

完整免责声明：

`This calculator provides engineering reference values based on Electri Terminal selection-guide data. Final selection should be verified against the target product specification, application current, wire type, insulation requirement, and stud/hole fit.`

复制结果模板：

`Reference selection: {input}. Matched {wireRange}, AWG {awg}, {color} color code, max current {current} A. Stud/hole: {stud} / {holeMm} mm ({holeInch} inch). Confirm terminal form, insulation code, and product specification before final selection.`
