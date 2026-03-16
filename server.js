# ✨ Lumière — AI Skincare Recommender

## Deploy on Replit in 5 minutes

### Step 1 — Upload to Replit
1. Go to [replit.com](https://replit.com) and sign in (free account)
2. Click **+ Create Repl**
3. Choose **"Import from ZIP"** or **"Node.js"** template
4. Upload all these files, maintaining the folder structure:
   ```
   lumiere/
   ├── server.js
   ├── package.json
   ├── .replit
   └── public/
       └── index.html
   ```

### Step 2 — Add your Anthropic API Key (SECRET)
1. In your Repl, click the **🔒 Secrets** tab (padlock icon in the left sidebar)
2. Click **+ New Secret**
3. Key: `ANTHROPIC_API_KEY`
4. Value: your Anthropic API key (get one at [console.anthropic.com](https://console.anthropic.com))
5. Click **Add Secret**

> ⚠️ Never paste your API key directly into the code — always use Secrets!

### Step 3 — Run it
1. Click the big green **▶ Run** button
2. Replit will install dependencies and start the server
3. Your site will appear in the preview panel with a live URL like:
   `https://lumiere-skincare.yourusername.repl.co`

### Step 4 — Share!
Copy that URL and share it with anyone. The AI recommendations will work fully for all visitors.

---

## File Structure
```
server.js        → Node.js backend (proxies Anthropic API securely)
package.json     → Dependencies (express, node-fetch)
.replit          → Replit run configuration
public/
  index.html     → The full website frontend
```

## How it works
- Users fill the quiz on the frontend
- Frontend sends quiz data to `/api/recommend` on YOUR server
- Your server adds the secret API key and calls Anthropic
- Result is sent back to the frontend and displayed
- Your API key is NEVER exposed to visitors

---

*Built with Claude · Lumière Skincare Intelligence*
