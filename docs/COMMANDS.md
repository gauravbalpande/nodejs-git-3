# Git Commands Reference

## Basic Commands

### Repository Setup
```bash
git init                          # Initialize repository
git clone <url>                   # Clone repository
git remote add origin <url>       # Add remote
git remote -v                     # View remotes
```

### Status & Information
```bash
git status                        # Check status
git log                           # View commit history
git log --oneline --graph --all   # Visual history
git diff                          # Show changes
git diff --staged                 # Show staged changes
git show <commit>                 # Show commit details
```

### Branching
```bash
git branch                        # List branches
git branch <name>                 # Create branch
git checkout <branch>             # Switch branch
git checkout -b <branch>          # Create and switch
git branch -d <branch>            # Delete branch
git branch -m <old> <new>         # Rename branch
git branch -a                     # List all branches
```

### Committing
```bash
git add <file>                    # Stage file
git add .                         # Stage all
git commit -m "message"           # Commit with message
git commit -am "message"          # Stage and commit
git commit --amend                # Amend last commit
```

### Remote Operations
```bash
git push origin <branch>          # Push branch
git push -u origin <branch>       # Push and set upstream
git pull origin <branch>          # Pull changes
git fetch origin                  # Fetch without merge
git push --tags                   # Push all tags
```

### Merging
```bash
git merge <branch>                # Merge branch
git merge --no-ff <branch>        # Merge with merge commit
git merge --abort                 # Abort merge
```

### Rebasing
```bash
git rebase <branch>               # Rebase onto branch
git rebase -i HEAD~3              # Interactive rebase
git rebase --continue             # Continue rebase
git rebase --abort                # Abort rebase
```

### Stashing
```bash
git stash                         # Stash changes
git stash save "message"          # Stash with message
git stash list                    # List stashes
git stash apply                   # Apply last stash
git stash apply stash@{n}         # Apply specific stash
git stash pop                     # Apply and remove
git stash drop                    # Remove stash
git stash clear                   # Clear all stashes
```

### Tagging
```bash
git tag                           # List tags
git tag <name>                    # Create tag
git tag -a <name> -m "msg"        # Annotated tag
git push origin <tag>             # Push tag
git push --tags                   # Push all tags
git tag -d <name>                 # Delete local tag
git push origin --delete <tag>    # Delete remote tag
```

### Undoing Changes
```bash
git checkout -- <file>            # Discard changes
git reset HEAD <file>             # Unstage file
git reset --soft HEAD~1           # Undo commit, keep changes
git reset --hard HEAD~1           # Undo commit, discard changes
git revert <commit>               # Revert commit
git clean -fd                     # Remove untracked files
```

### Advanced
```bash
git cherry-pick <commit>          # Apply specific commit
git reflog                        # Show reference log
git bisect start                  # Start binary search
git blame <file>                  # Show who changed what
git show-branch                   # Show branches
```

## Aliases (Optional Setup)
```bash
git config --global alias.co checkout
git config --global alias.br branch
git config --global alias.ci commit
git config --global alias.st status
git config --global alias.lg "log --oneline --graph --all"
```