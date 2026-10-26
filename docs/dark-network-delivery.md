# 暗色知识星图：实现与验收

## 页面与组件
- `/`：HeroLanding 的 SVG 透视网络持续慢速旋转，节点悬停/键盘聚焦时暂停，支持减弱动态设置。四领域配色和 GraphCanvas 共用视觉布局；原始知识与关系数据不变。
- `/map`：总览、搜索、筛选、缩放、拖动、路径方向、关系理由保留。暗色发光节点、高亮路径、淡化无关节点。
- `/map?node=quadratic-function`：知识聚焦；兼容原 `focus` 查询与 `/concept/[id]`。
- `/diagnose?node=quadratic-function`：新增 DiagnosisWorkspace；复用 DiagnosisFlow 的真实前置遍历，增加返回、修改历史回答、重启与图谱联动。
- `/map?mode=teacher&node=quadratic-function`：新增 TeacherConceptPanel，课程位置、前置、后续、依赖依据、掌握证据、误区、来源和教学路径。TeacherTools 使用核心前置排序，导出暗色 PNG。
- 关于、方法、共建页面沿用同一暗色基础。

## 响应式修复
`app/responsive.css` 统一布局：大屏三栏、中屏两栏、900px 以下上下布局。低高度窗口压缩工具栏而保留内容滚动。手机保留图谱、缩放与路径操作；首页重新排布标题、按钮、地图和知识入口。面板与表单允许收缩和文本换行。

## 视觉与内容边界
使用原生 SVG pseudo-3D，不引入 Three.js。与参考图保持深蓝黑、领域发光、透明面板和英文斜体层次。数据仅有 36 个节点、47 条关系，因此没有复制参考图中的数百条虚构连接；星尘只是非交互背景。前台没有 demo、测试版或 AI generated 标签；内部审核枚举与来源 ID 保留，方法页如实解释研究构建状态。没有伪造专家审核、教材页码或完成课程对照。

## 验证记录
- 生产构建、TypeScript、6 项图逻辑测试、数据 schema/关系/审核/校验和通过。
- 320×740、390×844、768×1024、1024×768、1280×600、1440×900、1920×1080，分别检查首页、地图总览、聚焦、教师和诊断，35 组无横向溢出，图谱均有可用高度。
- 诊断回答回退通过；在方程不确定、因式分解不会、其余已会的回答下，正确建议因式分解。所有已会的分支有逻辑测试覆盖。
- 教师核心前置排序与 PNG 下载实际完成。
- 修复空间布局浮点精度引起的服务端/浏览器 hydration 差异；尺寸检查期间无控制台错误。

## 运行与部署
开发：`npm install` 后 `npm run dev -- --port 3011`。
生产本地：`npm run build` 后 `npm run start -- --port 3011`。
现有 Vercel 项目已连接 GitHub：main 推送触发生产部署，其他分支用于预览。本次暗色重构与响应式修复通过 main 分支发布；部署状态以 Vercel 的构建结果为准。

## 局限
诊断是自我报告式复习建议，回答仅保存在当前页面内存中，刷新后重置。SVG 提供空间投影，不是真正的 WebGL 场景。课程与教材映射仍沿用已有数据的覆盖范围；并未新增专家审校结果。手机图谱适合缩放后查看细节，完整关系也可通过文字面板阅读。

截图位于 `output/playwright/`（本地验收产物，不进入 Git）：dark-home.png、dark-focus.png、dark-diagnosis-result.png、dark-teacher.png、responsive-mobile-map.png、responsive-short-desktop.png、dark-teaching-export.png。
