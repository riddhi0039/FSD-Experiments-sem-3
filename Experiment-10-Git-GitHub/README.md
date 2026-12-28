# Experiment 10: Version Control and GitHub Submission

## Aim
Initialize a local Git repository, commit the Express/MongoDB project and push it to GitHub without secrets.

## Procedure
1. Create a new empty GitHub repository (for example, `fsd-student-api`). If your local project already has a README, do not initialize the remote with another README.
2. In the project root, ensure `.gitignore` excludes `node_modules/` and `.env`.
3. Run:
   ```bash
   git init
   git branch -M main
   git add .
   git status
   git commit -m "Initial student REST API"
   git remote add origin https://github.com/<YOUR-USERNAME>/<YOUR-REPOSITORY>.git
   git push -u origin main
   ```
4. Refresh GitHub and verify README, `.gitignore`, package files and source code are visible.
5. Confirm `.env` and `node_modules/` are not uploaded.

## Experiment-by-experiment commits
The instruction sheet asks you to complete, verify, screenshot, commit and push each experiment before starting the next. From the repository root, for example:
```bash
git add Experiment-01-Event-Loop
git commit -m "Experiment 01: Node.js event loop"
git push
```
Repeat for Experiments 02–12, adjusting the folder and commit message. Do not use fake commit hashes or claim a push until GitHub confirms it.

## Security
If a secret was committed, deleting the file in a later commit does not erase it from Git history. Revoke/rotate the exposed credential.
