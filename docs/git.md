# git 常用命令

## 1. 初始化一个 git 仓库

```bash
git init # 初始化一个 git 仓库
git add . # 添加所有文件到暂存区
git commit -m "first commit" # 提交暂存区的文件到本地仓库
git remote add <remote-url> # 添加远程仓库
git push -u <remote-name> <branch-name> # 推送本地仓库的文件到远程仓库并且设置关联分支
```

## 2. 提交文件到远程仓库

```bash
git add . # 添加所有文件到暂存区
git commit -m "xxxx" # 提交暂存区的文件到本地仓库
git push # 推送本地仓库的文件到远程仓库
```

