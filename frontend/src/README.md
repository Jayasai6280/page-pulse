# 🚀 Page Pulse

Page Pulse is a website analysis tool that analyzes any website and provides useful SEO and performance information.

---

## ✨ Features

- Analyze any website URL
- HTTP Status Code
- Response Time
- Page Title
- Meta Description
- H1 Count
- Images Missing Alt Attributes
- Word Count

---

## 🛠 Tech Stack

### Frontend
- React
- Vite
- Axios

### Backend
- Node.js
- Express.js
- Axios
- Cheerio

---

## 📂 Project Structure

```
page-pulse/
│
├── backend/
│   ├── index.js
│   ├── package.json
│   └── index.test.js
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## 🚀 Installation

### Clone Repository

```bash
git clone https://github.com/Jayasai6280/page-pulse.git
```

---

### Backend Setup

```bash
cd backend
npm install
node index.js
```

Server runs on:

```
http://localhost:5000
```

---

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```
http://localhost:5174
```

---

## 📡 API

### POST /analyze

Endpoint

```
http://localhost:5000/analyze
```

### Request

```json
{
  "url": "https://example.com"
}
```

### Sample Response

```json
{
  "status": 200,
  "responseTime": "250 ms",
  "title": "Example Domain",
  "metaDescription": "Example description",
  "h1Count": 1,
  "imagesMissingAlt": 0,
  "wordCount": 17
}
```

---

## 🧪 Testing

Run backend tests:

```bash
cd backend
npm test
```

---

## 📸 Output

The application displays:

- Website Status
- Response Time
- Title
- Meta Description
- H1 Count
- Images Missing Alt
- Word Count

---

## 👨‍💻 Author

**Jayasai**

GitHub: https://github.com/Jayasai6280