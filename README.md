# AMFI CORS Proxy Server

A dedicated CORS proxy server for the AMFI (Association of Mutual Funds in India) API.

## 🚀 Deploy to Render

### Step 1: Create New Web Service
1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click "New" → "Web Service"
3. Connect your repository or upload these files

### Step 2: Configure Service
- **Name**: `amfi-cors-proxy` (or any name you prefer)
- **Environment**: `Node`
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Instance Type**: `Free` (sufficient for this use case)

### Step 3: Environment Variables (Optional)
- `NODE_ENV`: `production`

### Step 4: Deploy
- Click "Create Web Service"
- Wait for deployment to complete
- Note your service URL: `https://your-service-name.onrender.com`

## 🔧 Usage

Once deployed, your AMFI proxy will be available at:
- **Health Check**: `https://your-service-name.onrender.com/`
- **AMFI Data**: `https://your-service-name.onrender.com/amfi-nav`

## 📊 Features

- ✅ **CORS Enabled**: Works from any domain
- ✅ **Caching**: 30-minute cache headers for performance
- ✅ **Error Handling**: Detailed error messages
- ✅ **Health Checks**: Built-in health monitoring
- ✅ **Logging**: Request and response logging
- ✅ **Validation**: Data integrity checks

## 🔒 Security Notes

- Currently allows all origins (`*`) - you can restrict this to your domain later
- No authentication required - AMFI data is public
- Rate limiting handled by Render's infrastructure

## 📈 Monitoring

Check the Render logs to monitor:
- Request frequency
- Response times
- Error rates
- Data fetch success/failure

## 🛠 Local Development

```bash
cd amfi-proxy-server
npm install
npm run dev
```

Server will run on `http://localhost:10000`