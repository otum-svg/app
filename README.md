# The Glorious Gym — Railway Deployment

## Deploy on Railway (3 ways)

### Option A — GitHub (recommended)
1. Push this folder to a GitHub repo
2. Go to railway.app → New Project → Deploy from GitHub repo
3. Select your repo — Railway auto-detects `railway.json`
4. Done! Railway builds and deploys automatically

### Option B — Railway CLI
1. Install CLI: `npm install -g @railway/cli`
2. Run inside this folder:
   ```bash
   railway login
   railway init
   railway up
   ```

### Option C — railway.app Dashboard (drag & drop)
1. Go to railway.app → New Project → Empty Project
2. Add a service → GitHub Repo (or use CLI above)

## Build settings Railway uses
| Setting | Value |
|---|---|
| Build Command | `npm install && npm run build` |
| Start Command | `npm start` |
| Node Version | 18+ (auto-detected) |
| Port | Auto-assigned via `$PORT` |

## Local preview
```bash
npm install
npm run build
npm start
```
