# 星海 ERP · 纯 UI 预览

这是纯 UI 预览，不接业务逻辑与后端。凭证、单据和权限数据都写在 `src/store.js` 里。按钮只改浏览器中的状态文字、开关抽屉、切换页签或过滤表格，不保存、不过账、不请求接口。

本目录不参与仓库根目录的 Go / templ 构建，也不会被 `make dev` 启动。

## 运行

```bash
cd ui-preview
npm install
npm run dev       # http://localhost:5173
npm run build     # 产物在 ui-preview/dist/
npm run preview   # 预览构建结果 http://localhost:4173
```

构建入口：`ui-preview/dist/index.html`。`dist/` 被仓库 `.gitignore` 忽略，需要在本地执行 `npm run build` 后才会出现。

## 页面

| 路径 | 内容 |
|---|---|
| `/vouchers` | 凭证录入。凭证号、日期、摘要、附件数，以及科目、借贷方、辅助核算。保存草稿 / 提交 / 审核 / 过账 / 红冲只切换本地状态。 |
| `/documents` | 单据流。页签为采购、销售、退货(P1)。点行打开明细抽屉，再次点击同一行关闭。 |
| `/permissions` | 五档权限。范围 1 全部到 5 仅本人。勾选只影响本页显示；「当前可见数据」按角色和范围在浏览器内过滤。 |
| `/home` | 首页，链到上面三个模块。 |

技术栈：Vue `3.5.47`、Vue Router `4.6.4`、Vite `6.4.6`。
