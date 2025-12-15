# JWQ CLI

一个基于 Node.js 的 Vue.js 项目脚手架工具，帮助开发者快速创建 Vue 项目并生成常用的组件、页面、路由和状态管理文件。

## 🚀 功能特性

- **项目创建**: 从 Git 仓库克隆 Vue 项目模板
- **组件生成**: 快速生成 Vue 组件模板
- **页面生成**: 生成页面组件和对应的路由配置
- **状态管理**: 生成 Vuex store 模块和类型定义
- **自动化流程**: 自动安装依赖、启动开发服务器、打开浏览器

## 📦 安装

### 全局安装
```bash
npm install -g jwq
```

### 本地开发
```bash
git clone <repository-url>
cd mycli
npm install
npm link  # 创建全局链接
```

## 🛠️ 使用方法

### 创建新项目
```bash
jwq create <项目名称>
```
这个命令会：
1. 从 GitHub 克隆 Vue 项目模板
2. 自动安装项目依赖
3. 启动开发服务器
4. 在浏览器中打开项目 (http://localhost:8080)

**示例：**
```bash
jwq create my-vue-app
```

### 添加组件
```bash
jwq addcpn <组件名称> [-d 目标目录]
```
生成一个完整的 Vue 组件文件，包含 template、script 和 style 部分。

**示例：**
```bash
# 在默认目录 src/components 创建组件
jwq addcpn HelloWorld

# 在指定目录创建组件
jwq addcpn UserCard -d src/components/user
```

### 添加页面和路由
```bash
jwq addpage <页面名称> [-d 目标目录]
```
生成页面组件和对应的路由配置文件。

**示例：**
```bash
# 在默认目录 src/pages 创建页面
jwq addpage Home

# 在指定目录创建页面
jwq addpage About -d src/views
```

### 添加状态管理
```bash
jwq addstore <store名称> [-d 目标目录]
```
生成 Vuex store 模块和类型定义文件。

**示例：**
```bash
# 在默认目录 src/store/modules 创建 store
jwq addstore User

# 在指定目录创建 store
jwq addstore Product -d src/store/modules/product
```

## 📋 命令选项

| 选项 | 简写 | 描述 | 示例 |
|------|------|------|------|
| `--dest` | `-d` | 指定目标目录 | `-d src/components` |
| `--framework` | `-f` | 指定框架模板 | `-f vue` |
| `--jwq` | `-j` | JWQ CLI 标识 | `-j` |
| `--version` | `-V` | 显示版本号 | `--version` |
| `--help` | `-h` | 显示帮助信息 | `--help` |

## 📁 项目结构

```
mycli/
├── index.js                 # CLI 入口文件
├── package.json            # 项目配置
├── lib/                    # 核心库文件
│   ├── core/              # 核心功能
│   │   ├── action.js      # 执行动作逻辑
│   │   ├── create.js      # 命令创建
│   │   └── help.js        # 帮助选项
│   ├── config/            # 配置文件
│   │   └── vueRepo.js     # Vue 模板仓库配置
│   ├── templates/         # EJS 模板文件
│   │   ├── vue-component.ejs  # Vue 组件模板
│   │   ├── vue-router.ejs     # 路由配置模板
│   │   ├── vue-store.ejs      # Store 模块模板
│   │   └── vue-types.ejs      # 类型定义模板
│   └── utils/             # 工具函数
└── README.md              # 项目文档
```

## 🔧 技术栈

- **Node.js**: 运行环境
- **Commander.js**: 命令行接口框架
- **download-git-repo**: Git 仓库下载工具
- **EJS**: 模板引擎
- **Open**: 浏览器打开工具

## 📝 生成的文件模板

### Vue 组件模板
生成的组件包含完整的 Vue 单文件组件结构：
- `<template>`: 模板部分
- `<script>`: 逻辑部分（包含 props、data、methods 等）
- `<style scoped>`: 样式部分

### 路由配置
为页面自动生成路由配置文件，便于集成到项目的路由系统中。

### Store 模块
生成标准的 Vuex store 模块结构和 TypeScript 类型定义。

## 🌟 使用示例

### 完整的项目创建流程
```bash
# 1. 创建新项目
jwq create my-awesome-app

# 2. 添加用户相关组件
jwq addcpn UserProfile -d src/components/user
jwq addcpn UserList -d src/components/user

# 3. 添加页面
jwq addpage Dashboard -d src/pages
jwq addpage Settings -d src/pages

# 4. 添加状态管理
jwq addstore User -d src/store/modules
jwq addstore App -d src/store/modules
```

## 🤝 贡献

欢迎提交 Issue 和 Pull Request 来改进这个项目！

## 📄 许可证

ISC License

## 🔗 相关链接

- [Vue.js 官方文档](https://vuejs.org/)
- [Commander.js 文档](https://github.com/tj/commander.js/)
- [EJS 模板引擎](https://ejs.co/)

---

**注意**: 确保你的系统已安装 Node.js 和 npm，并且网络连接正常以便下载项目模板。