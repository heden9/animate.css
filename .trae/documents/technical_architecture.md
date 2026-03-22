# Labubu 潮玩电商网站 - 技术架构文档

## 1. 架构设计

```mermaid
graph TD
    A["用户浏览器 (Client)"] --> B["React 前端应用"]
    B --> C["页面路由 (React Router)"]
    B --> D["状态管理 (Zustand)"]
    B --> E["UI 组件库 (Tailwind CSS + Framer Motion)"]
    E --> F["Icon 集合 (Lucide React)"]
```

## 2. 技术栈说明
- **前端框架**: React 18
- **构建工具**: Vite
- **样式方案**: Tailwind CSS 3 (用于快速构建极简、黑白灰及亮色点缀的样式)
- **动画库**: Framer Motion (用于实现页面切换、元素悬浮等自然流畅的动效)
- **路由管理**: React Router DOM (v6)
- **图标库**: Lucide React (提供统一、无 emoji 的现代图标)
- **状态管理**: Zustand (轻量级状态管理，用于购物车或用户登录状态模拟)

## 3. 路由定义
| 路由路径 | 页面名称 | 描述 |
|-------|---------|---------|
| `/` | Home | 首页 (轮播图、新品发售、热门推荐) |
| `/auth` | Auth | 注册与登录页 (邮箱验证) |
| `/products` | ProductList | 商品列表页 (展示所有 Labubu 潮玩) |
| `/products/:id` | ProductDetail | 商品详情页 (3张角度图、详情、评价) |

## 4. 核心组件设计
1. **Layout 组件**: 包含全局的 Header（导航栏）和 Footer，响应式设计。
2. **HeroCarousel 组件**: 首页全屏/大尺寸轮播图，带 Framer Motion 过渡。
3. **ProductCard 组件**: 统一的商品展示卡片，黑白灰背景，悬浮时图片轻微放大或出现亮色边框/阴影。
4. **Gallery 组件**: 详情页的 3 张不同角度图片展示器。
5. **AuthForm 组件**: 极简风格的邮箱登录/注册表单。

## 5. 模拟数据 (Mock Data) 模型
由于当前为纯前端项目，不涉及真实后端，将使用本地 Mock 数据。

### 5.1 数据模型定义
```mermaid
erDiagram
    USER {
        string id
        string email
        string name
    }
    PRODUCT {
        string id
        string name
        number price
        string description
        string material
        string size
        string category
    }
    PRODUCT_IMAGE {
        string id
        string productId
        string url
        string angle
    }
    REVIEW {
        string id
        string productId
        string userId
        string content
        number rating
    }
    
    PRODUCT ||--o{ PRODUCT_IMAGE : has
    PRODUCT ||--o{ REVIEW : receives
    USER ||--o{ REVIEW : writes
```

### 5.2 数据结构示例
```typescript
interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  images: string[]; // 固定为 3 张图片的 URL
  material: string;
  size: string;
  isNewRelease: boolean;
  isTrending: boolean;
}

interface Review {
  id: string;
  productId: string;
  userName: string;
  content: string;
  date: string;
}
```
