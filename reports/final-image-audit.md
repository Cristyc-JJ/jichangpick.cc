# 最终图片资产与规范验收报告｜jichangpick.cc

**验收日期**：2026-12-12

---

## 一、图片整改成果

1. **Hero 主视觉尺寸修正**：`public/images/ink/hero-shanshui.webp` 已从 `1920×1080` 重裁为 **`1920×900`**，有效控制首屏高度并配合左浅右浓梯度保证文字对比度。
2. **12 家品牌正方形 Logo 补齐**：已在 `public/images/brands/` 生成全部 12 家品牌的 **`80×80` 正方形国风篆印 SVG**（`object-fit: contain`），彻底取代此前的山水卡片占位；无公开授权商标的品牌统一以文字篆印标识，不伪造第三方 Logo。
3. **文章缩略图统一 16:9**：已在 `public/images/articles/` 生成 8 张 **`1200×675`（严格 16:9）** WebP 封面，所有文章卡片统一采用 `aspect-ratio: 16 / 9` + `object-fit: cover`，消除大小不一与拉伸变形。
4. **Alt 属性全覆盖**：`npm.cmd run audit` 扫描全部 70 个 HTML 页面，0 处缺失 `alt` 属性（装饰性云雾 SVG 均设为 `alt=""` + `aria-hidden="true"`）。
