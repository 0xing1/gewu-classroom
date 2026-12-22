<div align="center">

# 格物课堂

**纯前端、离线可用的交互式 3D 学科展馆：物理课《环心》 & 化学课《从铝土矿到铝锭》**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-236b64?style=flat-square&logo=githubpages&logoColor=white)](https://0xing1.github.io/gewu-classroom/)
[![WebGL](https://img.shields.io/badge/3D-WebGL%20%2F%20Three.js-1e293b?style=flat-square&logo=threedotjs&logoColor=white)](https://threejs.org/)
[![Zero Build](https://img.shields.io/badge/Offline-Zero%20Build%20Static-0f766e?style=flat-square)](#本地运行)
[![License](https://img.shields.io/badge/License-MIT-475569?style=flat-square)](LICENSE)

[在线体验](https://0xing1.github.io/gewu-classroom/) · [展馆预览](#展馆预览) · [课程内容](#课程内容) · [架构与目录](#架构与目录) · [本地运行](#本地运行)

</div>

---

## 项目简介

**格物课堂**收录两门面向高中理科与科学传播的**全交互 3D 课程展馆**，所有三维模型、渲染引擎与图表库均已本地化打包，无需后端、无需外网 CDN、无需构建工具，打开即用。

- **《环心》· 物理课**：以托卡马克聚变实验装置为核心，覆盖 12 座实验厂区设施、堆芯 120° 剖切与剖解、系统路线与粒子视效。
- **《从铝土矿到铝锭》· 化学课**：包含临港铝业联合厂海侧全景总图（13 个工段）、拜耳法 7 工段剖面 3D 课件、母液回用定量探究实验，以及可打印的学生任务单与教师教案。

---

## 展馆预览

| 首页展馆（双模型实时 3D 旋转与键盘交互） | 物理课《环心》· 12 座聚变实验厂区 |
| :---: | :---: |
| ![格物课堂首页](media/screenshots/01-home.png) | ![环心聚变实验厂区](media/screenshots/02-physics.png) |

| 化学课《临港铝业联合厂》· 海侧全景与工段切换 | 拜耳法 3D 课件 · 高压溶出釜剖面（V-201） |
| :---: | :---: |
| ![临港铝业联合厂](media/screenshots/03-chemistry-factory.png) | ![高压溶出釜剖面](media/screenshots/04-chemistry-course.png) |

| 母液回用定量实验 · 物料账本与六轮杂质对照 | 可打印教案与学生任务单 |
| :---: | :---: |
| ![母液回用实验](media/screenshots/05-recycle-lab.png) | ![课堂活动单](media/screenshots/06-classroom-guide.png) |

<p align="center">
  <img src="media/screenshots/07-mobile-home.png" alt="移动端 390×844 竖屏展馆" width="240" />
  <br />
  <sub>移动端（390 × 844）：自适应双层展馆排版，支持触控拖拽旋转模型</sub>
</p>

> 截图均由本地静态 HTTP 服务 + 无头 Chrome（WebGL）真实渲染采集。

---

## 课程内容

### 1. 物理课：《环心》—— 一座聚变实验工厂的内与外
- **六种交互视角**：`厂区`、`主机`、`剖面`、`堆芯剖解`、`粒子`、`检视`。
- **完整实验厂区**：包含聚变主机、总装厂房、换热冷却、低温系统、电源变电、维护机械臂及控制室等 12 个可点击编号设施，配套部件图录与展览手记。
- **精细剖切模型**：呈现环形真空室、环向/极向场线圈、中心螺线管、偏滤器与等离子体环等结构层次。

### 2. 化学课：《从铝土矿到铝锭》—— 工业流程与定量探究
- **临港铝业联合厂总图**（`chemistry/factory.html`）：支持「临港巡看 / 全厂总图」双机位与沿岸移镜滑块，覆盖 `00 全厂总图` 至 `12 赤泥处置`，可开关流向线、单独高亮某条厂内物料管路或打开厂房剖视。
- **拜耳法 3D 课件**（`chemistry/index.html`）：串联 `01 破碎洗矿` → `07 熔盐电解`，同步展示设备剖面、净离子方程式、关键知识与课堂探究问题，并内嵌「溶出与闪蒸」动手模拟曲线。
- **定量回用实验**（`chemistry/recycle.html`）：联动 3D 分解槽与过滤带，提供「01 物料账本」与「02 六轮对照」两种工作区，让学生用相邻档位数据证明母液回用率边界。
- **课堂活动单与教案**（`chemistry/classroom.html`）：针对打印场景优化的学生任务单与教师参考答案。

---

## 架构与目录

```mermaid
flowchart LR
  HOME["index.html\n3D 双展馆首页"]
  PHY["physics.html\n《环心》外壳"]
  CHEM["chemistry.html\n铝业联合厂外壳"]
  PAPP["physics/index.html\n聚变厂区与堆芯剖解"]
  FACT["chemistry/factory.html\n13 工段临港总图"]
  COURSE["chemistry/index.html\n7 工段拜耳法课件"]
  LAB["chemistry/recycle.html\n母液回用定量实验"]
  DOC["chemistry/classroom.html\n打印任务单与教案"]

  HOME --> PHY --> PAPP
  HOME --> CHEM --> FACT
  FACT --> COURSE
  COURSE --> LAB
  COURSE --> DOC
```

```text
gewu-classroom/
├── index.html                  # 展馆首页（实时双模型展示）
├── physics.html                # 物理课导航外壳
├── chemistry.html              # 化学课导航外壳
├── site.css                    # 展馆主视觉与响应式样式
├── gallery.js                  # 首页双 WebGL 模型交互脚本
├── viewer.js                   # 课程加载状态切换
├── physics/
│   └── index.html              # 《环心》完整交互式 3D 应用
├── chemistry/
│   ├── factory.html / .js/.css # 临港铝业联合厂全景
│   ├── index.html / course.js  # 拜耳法 7 工段 3D 课件
│   ├── recycle.html / .js/.css # 母液回用定量探究实验
│   ├── classroom.html/.js/.css # 学生任务单与教师教案
│   └── licenses/               # 第三方开源组件许可证声明
├── media/                      # 课程 SVG 图标、预览图与实拍截图
├── .nojekyll                   # GitHub Pages 静态直出
└── LICENSE                     # MIT
```

---

## 本地运行

项目无构建步骤，静态 HTTP 服务即可运行（也可直接在线访问 [GitHub Pages](https://0xing1.github.io/gewu-classroom/)）：

```bash
git clone https://github.com/0xing1/gewu-classroom.git
cd gewu-classroom

# Python
python -m http.server 8080

# 或 Node.js
npx serve -l 8080 .
```

浏览器打开 `http://localhost:8080/` 即可体验；支持键盘 `←` / `→` 旋转首页模型、`Home` 复位、`Enter` 进入课程。

---

## 验证记录

已通过本地静态服务 + 无头 Chrome（WebGL）遍历全部 7 个页面与移动端视图（`390 × 844`）：
- JS 控制台报错：**`0`**
- 补齐首页矢量图标（`media/gewu.svg`），消除原本的 `/favicon.ico` 404，全部静态资源 HTTP 状态正常

---

## 致谢与许可

- 本项目包含并保留了所使用第三方前端库（Three.js、ECharts、Lucide、ZRender 等）的原始许可证，详见 [`chemistry/licenses/`](chemistry/licenses/)。
- 模型相对尺寸、管路路线与定量实验参数均为教学示意重构，非真实工程设计图或生产实测数据。

## License

[MIT License](LICENSE) © 2026 0xing1
