# DevOps Git Version Control Project

## 📋 Project Overview

This project demonstrates Git best practices and version control workflows for DevOps. It showcases proper branching strategies, commit conventions, pull requests, and collaborative development practices.

## 🎯 Learning Objectives

- ✅ Master Git fundamentals and workflows
- ✅ Implement branching strategies (main, dev, feature)
- ✅ Create and manage pull requests
- ✅ Handle merge conflicts
- ✅ Use Git tags for version control

## 🌳 Branching Strategy

### Branch Structure:
main (production-ready code)
└── dev (development branch)
     └── feature/feature-name (feature branches)


### Branch Descriptions:

- **`main`** - Production-ready, stable code only
- **`dev`** - Active development, integration branch
- **`feature/*`** - New features (e.g., feature/user-auth)

## 🚀 Getting Started

### Prerequisites
- Git 2.30+
- GitHub account
- Text editor (VS Code recommended)

### Initial Setup
```bash
# Clone repository
git clone https://github.com/gauravbalpande/nodejs-git-3.git
cd devops-git-project

# Check current branch
git branch

# View all branches
git branch -a
```

## 📖 Git Workflow

### 1. Creating a New Feature
```bash
# Switch to dev branch
git checkout dev
git pull origin dev

# Create feature branch
git checkout -b feature/add-authentication

# Make changes and commit
git add .
git commit -m "feat: add user authentication module"

# Push feature branch
git push origin feature/add-authentication
```

### 2. Creating Pull Request

1. Go to GitHub repository
2. Click "Pull requests" → "New pull request"
3. Base: `dev` ← Compare: `feature/add-authentication`
4. Add description and submit
5. Wait for review
6. Merge after approval

### 3. Merging to Main
```bash
# After dev is tested, merge to main
git checkout main
git pull origin main
git merge dev
git push origin main

# Create release tag
git tag -a v1.0.0 -m "Release version 1.0.0"
git push origin v1.0.0
```

## 🏷️ Commit Convention

We follow [Conventional Commits](https://www.conventionalcommits.org/):