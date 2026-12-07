# DNS Management System - Frontend

A React and Vite web application for managing domains, DNS records, DNS lookups, DNSSEC information, and query logs. Backend integration with the Flask API is in progress.

## Features
- **Dashboard:** Overview of DNS server status, domains, records, and queries
- **Domain Management:** Add, view, and delete domains
- **DNS Records:** Add and view DNS records (A, AAAA, CNAME, MX, NS, TXT)
- **DNS Lookup:** Search a domain and record type
- **DNSSEC:** View DNSSEC security status
- **Query Logs:** View DNS query history

> **Note:** Currently the app uses sample data. Real data will be loaded once it is connected to the backend API.

## Tech Stack
- React & Vite
- Tailwind CSS
- React Router
- Axios
- Lucide React Icons

## Prerequisites
- [Node.js](https://nodejs.org/) (LTS version)
- [Git](https://git-scm.com/)

## Installation and Setup
1. Clone the repository:
   ```bash
   git clone https://github.com/mim241/DNS-fronted.git
   cd DNS-fronted
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open the app in your browser:
   ```
   http://localhost:5173
   ```

## Build for Production
```bash
npm run build
npm run preview
```

## Project Structure
```text
src/
├── components/   # Sidebar, Navbar
├── pages/        # Dashboard, Domains, Records, DNSLookup, DNSSEC, Logs
├── services/     # API connection (api.js)
├── App.jsx
├── main.jsx
└── index.css
```

## Backend Connection
Set the backend address in `src/services/api.js`:

```javascript
baseURL: "http://<backend-ip>:5000/api"
```

## Pages
| Page | Route |
| ---- | ----- |
| Dashboard | `/` |
| Domains | `/domains` |
| DNS Records | `/records` |
| DNS Lookup | `/lookup` |
| DNSSEC | `/dnssec` |
| Query Logs | `/logs` |