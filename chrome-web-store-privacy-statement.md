# Chrome Web Store 隐私权与权限说明

适用扩展：Electri Terminal Calculator  
Manifest 版本：Manifest V3  
用途：Chrome Web Store 上架填写、权限审核说明、隐私权政策草稿

## 一、单一用途说明

### 中文填写版本

Electri Terminal Calculator 的单一用途是提供端子选型相关的本地工程参考计算。用户可以输入 AWG、mm2、螺柱尺寸、孔径、端子类型或绝缘代码，或在网页中主动选中文本后通过右键菜单发送到插件中解析。插件会在本地返回线径范围、颜色代码、螺柱孔径、端子类型和绝缘结构等参考信息，并允许用户复制结果用于邮件、报价或工程备注。

插件不提供广告、追踪、账号系统、网页内容监控、浏览历史分析或与端子选型无关的功能。

### English version

The single purpose of Electri Terminal Calculator is to provide local engineering reference calculations for electrical terminal selection. Users can enter AWG, mm2, stud size, hole size, terminal type, or insulation code, or send selected webpage text to the extension through the context menu. The extension processes this information locally and returns reference data such as wire-size range, color code, stud or hole size, terminal type, and insulation structure. Users can copy the generated result for emails, quotations, BOM notes, or engineering comments.

The extension does not provide advertising, tracking, account login, continuous webpage monitoring, browsing history analysis, or features unrelated to terminal selection.

## 二、权限使用理由

### contextMenus

中文填写版本：

`contextMenus` 用于在用户选中网页文本时显示右键菜单项 “Calculate with Electri Terminal”。用户点击该菜单后，插件会把用户主动选中的文本发送到本地计算器中，用于识别 AWG、mm2、螺柱尺寸、端子类型或绝缘代码。插件不会自动扫描网页内容。

English version:

`contextMenus` is used to add the “Calculate with Electri Terminal” item to the right-click menu when the user selects webpage text. When the user clicks this menu item, the selected text is sent to the local calculator to identify AWG, mm2, stud size, terminal type, or insulation code. The extension does not automatically scan webpage content.

### storage

中文填写版本：

`storage` 用于在本地保存插件运行所需的少量状态，例如最近一次查询内容、当前查询模式，以及用户通过右键菜单发送到插件中的待解析选中文本。这些数据仅保存在用户浏览器本地，用于恢复插件界面状态和提升重复查询效率，不会上传到服务器，也不会与第三方共享。

English version:

`storage` is used to save a small amount of local extension state, such as the most recent query, the selected calculator mode, and selected text sent from the context menu for parsing. This data is stored only in the user’s local browser to restore the extension state and improve repeated lookup efficiency. It is not uploaded to a server or shared with third parties.

### clipboardWrite

中文填写版本：

`clipboardWrite` 用于在用户点击 “Copy” 按钮时，将计算或查询结果写入剪贴板，方便用户粘贴到邮件、报价、BOM 备注或工程沟通内容中。插件只会在用户明确点击复制按钮后写入剪贴板，不会读取剪贴板内容。

English version:

`clipboardWrite` is used when the user clicks the “Copy” button to write the calculation or lookup result to the clipboard, so the user can paste it into emails, quotations, BOM notes, or engineering communication. The extension writes to the clipboard only after the user explicitly clicks the copy button. It does not read clipboard content.

## 三、隐私权说明草稿

### 中文版本

Electri Terminal Calculator 尊重用户隐私。插件用于端子线径、AWG/mm2、螺柱孔径、端子类型和绝缘代码的本地参考计算。

本插件不会收集、出售或共享用户个人信息。插件不需要用户注册或登录，不收集姓名、邮箱、电话号码、付款信息、地理位置、浏览历史、Cookie、网站账号信息或网页访问记录。

用户输入的查询内容，以及用户主动通过右键菜单发送给插件的选中文本，仅用于在用户本地浏览器中完成端子选型参考计算。插件不会把这些内容上传到服务器，也不会发送给 Electri Terminal、Google 或任何第三方服务。

插件可能会使用 Chrome 本地存储保存少量状态，包括最近一次查询、当前查询模式和待解析的选中文本。这些数据只保存在用户设备本地，用于恢复插件界面状态和提高使用效率。用户可以通过清空插件输入、清除浏览器扩展数据或卸载插件删除这些本地数据。

插件提供复制结果功能。只有当用户主动点击 “Copy” 按钮时，插件才会把当前计算结果写入系统剪贴板。插件不会读取用户剪贴板中的已有内容。

本插件不会在后台持续监控网页，不会自动扫描网页内容，不会注入广告，不会进行用户追踪，也不会将用户数据用于广告、画像、再营销、信用评估或任何与端子选型参考无关的目的。

### English version

Electri Terminal Calculator respects user privacy. The extension provides local reference calculations for terminal wire size, AWG/mm2, stud or hole size, terminal type, and insulation code.

This extension does not collect, sell, or share personal information. It does not require user registration or login, and it does not collect names, email addresses, phone numbers, payment information, location, browsing history, cookies, website account information, or webpage visit records.

Queries entered by the user and selected webpage text explicitly sent to the extension through the context menu are used only to perform local terminal-selection reference calculations in the user’s browser. The extension does not upload this content to a server and does not send it to Electri Terminal, Google, or any third-party service.

The extension may use Chrome local storage to save a small amount of state, including the most recent query, the selected calculator mode, and selected text waiting to be parsed. This data is stored only on the user’s local device to restore the extension interface state and improve usability. Users can delete this local data by clearing the extension input, clearing browser extension data, or uninstalling the extension.

The extension includes a copy result feature. Only when the user explicitly clicks the “Copy” button does the extension write the current calculation result to the system clipboard. The extension does not read existing clipboard content.

The extension does not continuously monitor webpages in the background, automatically scan webpage content, inject ads, track users, or use user data for advertising, profiling, remarketing, credit evaluation, or any purpose unrelated to terminal-selection reference calculations.

## 四、Chrome Web Store 隐私问卷建议

建议填写为：

- 是否收集用户数据：不收集用户数据。
- 是否出售用户数据：否。
- 是否将用户数据用于广告或个性化推荐：否。
- 是否将用户数据转移给第三方：否。
- 是否使用远程服务器处理用户输入：否，查询和解析在本地完成。
- 是否读取浏览历史：否。
- 是否读取剪贴板：否，仅在用户点击复制按钮时写入剪贴板。

## 五、审核提示

当前 manifest 权限已精简为 `contextMenus`、`storage` 和 `clipboardWrite`。这三项都与现有功能直接对应，符合 Chrome Web Store 对最小必要权限的要求。

## 六、参考

- Chrome Web Store Program Policies: https://developer.chrome.com/docs/webstore/program-policies/policies
- Chrome Extensions permission list: https://developer.chrome.com/docs/extensions/reference/permissions-list
- contextMenus API: https://developer.chrome.com/docs/extensions/reference/api/contextMenus
- storage API: https://developer.chrome.com/docs/extensions/reference/api/storage
