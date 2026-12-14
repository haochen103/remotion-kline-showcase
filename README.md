# K 线展示 · Remotion 复刻

用 [Remotion](https://www.remotion.dev/) 复刻的一段 A 股日 K 线动效：深色背景的上证指数 (000001) 日线图，镜头先轻轻推近，随后快速下潜放大到最后一根 K 线，红框聚焦，最后白色 MA20 曲线从左到右擦亮并闪三次。

- 画布：1920 × 1080，30 fps，217 帧（7.233 s）
- 合成 ID：`KLineShowcase`
- 画面为静音（原片只有一条未使用的音轨）

## 快速开始

```bash
npm install

npm run dev        # 打开 Remotion Studio 预览 / 拖动时间轴
npm run render     # 渲染成片到 out/kline-showcase.mp4
npm run still      # 导出一张静帧到 out/preview.png（第 60 帧）
npm run typecheck  # tsc --noEmit
```

单张任意帧：

```bash
npx remotion still KLineShowcase out/frame-210.png --frame=210
```

## 时间轴

| 时间 | 动作 |
| --- | --- |
| 0 → 0.60 s | 第一段推镜（easeOutCubic）：水平放大 1 → 1.13，纵向 1 → 1.014，画面以最后一根 K 线为锚点左移，标题被推向左侧、纵向几乎不动 |
| 0.60 → 2.45 s | 保持不动 |
| 2.45 → 3.20 s | 第二段下潜（easeInOutCubic）：水平放大到 2.24、纵向到 2.03，视线落在最后 10 根 K 线上 |
| 2.60 → 3.30 s | 红框围绕最后一根 K 线缩放进场（外圈暗红 + 内圈亮红带微光） |
| 3.30 → 5.22 s | 停顿 |
| 5.22 → 5.45 s | 白色 MA20 主线自左向右擦亮（带淡紫光晕） |
| 5.40 → 6.86 s | MA20 高亮闪烁三次后熄灭 |

## 目录结构

```
src/
  index.ts                 registerRoot 入口
  Root.tsx                 Composition 注册（1920x1080 / 30fps / 217 帧）
  KLineShowcase.tsx        主合成：相机层 + 固定 HUD，组装各图层与时间控制
  theme.ts                 颜色、字体
  lib/
    camera.ts              两段推镜的关键帧与插值（TIMING / getCamera）
    easing.ts              clamp / lerp / easeOutCubic / easeInOutCubic 等
  components/
    Candles.tsx            60 根蜡烛（实体 + 上下影线）
    ChartLayers.tsx        网格线与成交量面板
    MovingAverages.tsx     MA5 / MA10 / MA20 / MA30 四条折线（导出 maPaths）
    GlowPulse.tsx          MA20 白色擦亮 + 闪烁高亮
    HighlightBox.tsx       最后一根 K 线的聚焦红框
    TextLayers.tsx         标题与图例、右侧价格轴、底部日期轴
  data/
    chartData.ts           从参考画面标定出的几何与数据（K 线、成交量、MA、标签坐标）
```

整个图表在 1920 × 1080 的「世界坐标」里静态排好，动画只作用在一个 `transform` 层上（`scaleX` / `scaleY` / `translate`，非等比缩放，`transform-origin: 0 0`），所以放大后标题、成交量、日期轴会自然移出画面，而左下角免责声明作为固定 HUD 始终不动。

## 数据说明

`src/data/chartData.ts` 里的 60 根 K 线、60 根成交量柱和四条均线，是从参考视频首帧逐像素标定得到的：先按立柱色块定位每根 K 线的 x 与实体上下沿，再用右侧刻度（4091.5 / 3999.7 / 3908.0 / 3816.2 / 3724.4）拟合出 y ↔ 数值的线性映射，均线沿色相做动态规划追踪后，与「由收盘价直接计算 MA」的结果在重叠区间混合。

因此这些数字是**为还原画面而反推的示意数据**，与真实历史行情不构成对应关系，仅作视觉复刻与技术演示使用。

## 其他

- 依赖：React 19、Remotion 4.0.550、TypeScript 5.6，锁定在 `package-lock.json`。
- 首次渲染时 Remotion 会自动下载一份 headless Chrome（约 100 MB），之后可离线渲染。
- `out/` 为渲染产物目录，已在 `.gitignore` 中忽略。