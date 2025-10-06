# 点击方块游戏

这是一个简单的点击方块小游戏，玩家通过点击方块来增加分数，并可以将分数保存到排行榜中。

## 游戏功能

- 🎯 点击绿色方块增加分数
- 🏆 自动记录最佳分数
- 📊 排行榜功能，可保存前10名玩家的成绩
- 🔄 重置分数功能
- 💾 使用本地存储保存游戏数据

## 如何使用

1. 将本项目的所有文件下载到本地
2. 双击打开 `index.html` 文件即可开始游戏
3. 点击绿色方块来增加分数
4. 点击「保存分数」按钮可以将当前分数保存到排行榜
5. 点击「重置分数」按钮可以重置当前分数

## 项目结构

```
qq聊天/
├── index.html  # 游戏主页面
├── style.css   # 样式文件
├── script.js   # 游戏逻辑
└── README.md   # 项目说明（本文档）
```

## 技术特点

- 使用纯HTML、CSS和JavaScript开发
- 响应式设计，支持不同屏幕尺寸
- 使用LocalStorage保存游戏数据
- 简洁美观的用户界面
- 流畅的动画效果

## 部署到QQ频道

要将此游戏添加到QQ频道，首先需要将游戏部署到云端并配置Firebase：

### 1. 配置Firebase（必须）

1. 访问 [Firebase控制台](https://console.firebase.google.com/)
2. 创建一个新的Firebase项目
3. 在项目中启用Firestore数据库
4. 在Firestore中创建两个集合：`scores` 和 `users`
5. 获取您的Firebase配置信息（在项目设置中）
6. 打开 `script.js` 文件，找到 `firebaseConfig` 对象，将其替换为您的配置信息

### 2. 部署到云端

推荐使用以下免费托管服务之一：

#### GitHub Pages（推荐）
1. 安装Git：
   - Windows：访问 [Git官网](https://git-scm.com/download/win) 下载并安装
   - 安装时保持默认选项即可
2. 创建GitHub账户（如果没有）
3. 创建一个新的GitHub仓库
4. 使用Git将项目上传到GitHub：
   ```bash
   git init
   git add .
   git commit -m "初始提交"
   git remote add origin https://github.com/您的用户名/您的仓库名.git
   git push -u origin main
   ```
5. 在GitHub仓库设置中启用GitHub Pages

#### Vercel
1. 访问 [Vercel官网](https://vercel.com/)
2. 创建账户并登录
3. 点击「New Project」
4. 上传项目文件夹或连接GitHub仓库
5. 按照提示完成部署

### 3. 添加到QQ频道
1. 获取托管后的网站URL
2. 在QQ频道中创建一个「网页」类型的应用
3. 填写相关信息并设置应用的访问链接为您的网站URL
4. 保存并发布应用

## Git安装指南

### Windows
1. 访问 [Git官网](https://git-scm.com/download/win)
2. 下载最新版本的Git for Windows
3. 运行安装程序，保持所有默认选项
4. 完成安装后，可以在命令提示符或PowerShell中使用git命令

### 验证安装
打开命令提示符，输入：
```
git --version
```
如果显示Git版本信息，则安装成功

### 基本Git配置
首次使用前，建议配置用户名和邮箱：
```
git config --global user.name "您的名字"
git config --global user.email "您的邮箱@example.com"
```

## 本地开发

如果您想修改游戏，可以直接编辑相应的文件：

- 修改 `index.html` 来更改游戏的HTML结构
- 修改 `style.css` 来更改游戏的外观样式
- 修改 `script.js` 来更改游戏的逻辑功能

## 注意事项

- 游戏数据现在保存在Firebase云端，即使电脑关机或清除浏览器缓存，数据也不会丢失
- 排行榜数据对所有访问游戏的用户可见
- 确保Firebase安全规则设置正确，以防止未授权访问
- 如果Firebase配置不正确，游戏会自动回退到本地存储模式作为备份

## License

本项目采用MIT许可证 - 详情请查看LICENSE文件