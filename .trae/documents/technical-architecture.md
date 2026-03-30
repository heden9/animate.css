## 1. 架构设计
本项目为纯前端单页面应用，不需要复杂的后端支持。状态管理和渲染逻辑均在客户端完成。

```mermaid
graph TD
    A["Frontend (React 18)"]
    A --> B["Game Engine (React Hooks + requestAnimationFrame)"]
    A --> C["UI Layer (Tailwind CSS)"]
    B --> D["State Management (useState/useReducer/useRef)"]
    B --> E["Collision & Logic Math"]
```

## 2. 技术描述
- **前端框架**: React@18
- **构建工具**: Vite
- **样式方案**: Tailwind CSS@3
- **游戏渲染机制**:
  - 采用 React 结合 CSS Grid 进行渲染。由于贪吃蛇通常网格数不会极大（例如 20x20），直接使用 React 渲染一系列 `div` 并配合 Tailwind 是完全可行且代码可读性极高的方案。
  - 使用 `useRef` 保存经常变动但不需立即触发重渲染的变量（如移动方向、游戏循环 ID 等）。
  - 使用 `requestAnimationFrame` 或自定义的 `useInterval` Hook 来控制游戏主循环的帧率。
- **本地存储**: 使用浏览器的 `localStorage` 保存用户的历史最高分（Best Score）。

## 3. 路由定义
本项目为单一游戏视图，不涉及复杂路由，仅需根路由：
| 路由 | 目标 |
|------|---------|
| `/` | 游戏主页面，包含所有功能组件 |

## 4. 核心组件设计
- `App.jsx`: 根组件，负责整体布局和样式背景。
- `GameBoard.jsx`: 游戏主面板组件，包含状态栏（分数）和网格渲染区。
- `Grid.jsx`: 负责渲染 `20x20` (可配置) 的游戏网格，并根据蛇身坐标和食物坐标渲染对应的方块。
- `Overlay.jsx`: 游戏结束或暂停时的浮层，包含重玩按钮和提示文本。

## 5. 数据模型 (前端状态)
```typescript
// 游戏状态定义
type GameState = 'IDLE' | 'PLAYING' | 'PAUSED' | 'GAME_OVER';

// 坐标定义
interface Position {
  x: number;
  y: number;
}

// 核心状态变量
interface GameData {
  snake: Position[];       // 蛇身节点数组，snake[0] 为蛇头
  food: Position;          // 当前食物坐标
  direction: Position;     // 当前移动向量，如 {x: 0, y: -1} 表示向上
  score: number;           // 当前得分
  bestScore: number;       // 最高得分 (从 localStorage 读取)
  status: GameState;       // 当前游戏状态
  speed: number;           // 当前游戏速度（可选，随分数增加而加快）
}
```
