# GitHub Pages详细部署指南

## 第一步：安装Git

1. 打开浏览器，访问 [Git官网下载页面](https://git-scm.com/download/win)
2. 点击下载Windows版本的Git
3. 下载完成后，双击安装文件开始安装
4. 安装过程中，所有选项保持默认，一路点击「Next」直到安装完成
5. 安装完成后，测试Git是否安装成功：
   - 按Win+R键，输入 `cmd`，点击「确定」打开命令提示符
   - 在命令提示符中输入 `git --version`
   - 如果显示Git版本信息（如 `git version 2.xx.x.windows.1`），则表示安装成功

## 第二步：创建GitHub账户

1. 打开浏览器，访问 [GitHub官网](https://github.com/)
2. 点击右上角的「Sign up」按钮
3. 按照提示填写：
   - 用户名（建议使用简单易记的英文名称）
   - 邮箱地址
   - 密码
4. 完成验证和注册流程
5. 注册成功后，登录你的GitHub账户

## 第三步：创建GitHub仓库

1. 登录GitHub后，点击右上角的「+」图标，选择「New repository」
2. 在「Repository name」输入框中，输入 `qq-click-game`
3. 可以添加一个简短的描述（可选）
4. 确保仓库类型选择为「Public」（公开，免费）
5. 勾选「Add a README file」选项
6. 点击「Create repository」按钮创建仓库
7. 创建成功后，你会看到仓库页面

## 第四步：复制仓库URL

1. 在新创建的仓库页面，点击绿色的「Code」按钮
2. 确保选择的是「HTTPS」选项
3. 点击复制按钮，将仓库URL复制到剪贴板
   - URL格式类似：`https://github.com/你的用户名/qq-click-game.git`

## 第五步：将游戏代码上传到GitHub

1. 按Win+R键，输入 `cmd`，点击「确定」打开命令提示符
2. 在命令提示符中，输入以下命令，按回车：
   ```
   cd d:\桌面\qq聊天
   ```
3. 初始化Git仓库：
   ```
   git init
   ```
4. 配置Git用户名和邮箱（使用你注册GitHub时的用户名和邮箱）：
   ```
   git config user.name "你的GitHub用户名"
   git config user.email "你的邮箱@example.com"
   ```
5. 添加所有文件到Git：
   ```
   git add .
   ```
6. 提交文件：
   ```
   git commit -m "初始提交"
   ```
7. 设置主分支名称：
   ```
   git branch -M main
   ```
8. 添加远程仓库（粘贴你之前复制的URL）：
   ```
   git remote add origin https://github.com/你的用户名/qq-click-game.git
   ```
9. 推送到GitHub：
   ```
   git push -u origin main
   ```
   - 这时候可能会弹出GitHub登录窗口，输入你的GitHub用户名和密码（或token）进行验证

## 第六步：启用GitHub Pages

1. 回到GitHub仓库页面
2. 点击顶部导航栏中的「Settings」选项
3. 在左侧菜单中，滚动到并点击「Pages」选项
4. 在「Source」部分，点击下拉菜单，选择「main branch」
5. 然后点击「Save」按钮
6. 页面会刷新，并显示一个提示：
   "Your site is published at https://你的用户名.github.io/qq-click-game/"
7. 复制这个URL，这就是你的游戏在线链接

## 第七步：测试游戏链接

1. 等待几分钟（GitHub Pages可能需要一些时间来部署）
2. 在浏览器中打开刚才复制的URL
3. 如果能看到你的点击方块游戏，说明部署成功！

## 第八步：添加到QQ频道

1. 打开QQ频道
2. 进入你想添加游戏的频道
3. 点击频道设置或应用管理
4. 选择「添加应用」或「创建应用」
5. 选择「网页」类型的应用
6. 填写应用名称（如「点击方块游戏」）
7. 在「应用链接」中粘贴GitHub Pages的URL
8. 保存并发布应用

## 常见问题与解决方法

**问题1：`git push` 时提示认证失败**
- 解决方法：GitHub现在推荐使用token进行认证。请在GitHub设置中生成一个个人访问令牌，使用该令牌作为密码。

**问题2：GitHub Pages部署后无法访问**
- 解决方法：等待几分钟后再试，或检查是否选择了正确的分支。

**问题3：游戏数据如何保存？**
- 由于GitHub Pages是静态网站，游戏数据会保存在访问者的浏览器本地存储中。如果需要云存储功能，请参考Firebase配置指南。

## 注意事项

- GitHub Pages是免费的静态网站托管服务
- 你的游戏链接可以分享给任何人访问
- 游戏代码会公开在GitHub上
- 如果对代码进行了修改，需要再次使用`git add .`、`git commit`和`git push`命令上传更新

恭喜！你已经成功将游戏部署到云端，可以通过链接随时访问了！