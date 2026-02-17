#!/usr/bin/env bash
set -e

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

# Create directories
mkdir -p src/{lib,components/{ui,portfolio}}

# vite.config.js
[ -f vite.config.js ] || cat > vite.config.js <<'EOF'
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } }
});
EOF

# index.html
[ -f index.html ] || cat > index.html <<'EOF'
<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1.0" />
    <title>Diana Valladares</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
EOF

# src/main.jsx
[ -f src/main.jsx ] || cat > src/main.jsx <<'EOF'
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')).render(<App />);
EOF

# src/index.css
[ -f src/index.css ] || cat > src/index.css <<'EOF'
@import "tailwindcss";
EOF

# tailwind.config.cjs
[ -f tailwind.config.cjs ] || cat > tailwind.config.cjs <<'EOF'
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: { extend: {} },
  plugins: [],
};
EOF

# src/lib/utils.js
[ -f src/lib/utils.js ] || cat > src/lib/utils.js <<'EOF'
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
export function cn(...inputs){ return twMerge(clsx(...inputs)); }
EOF

# src/components/ui/button.jsx
[ -f src/components/ui/button.jsx ] || cat > src/components/ui/button.jsx <<'EOF'
import * as React from "react";
import { cn } from "@/lib/utils";

const Button = React.forwardRef(({ className, variant = "default", size = "default", children, ...props }, ref) => {
  return (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
        variant === "default" && "bg-slate-900 text-white hover:bg-slate-800",
        variant === "outline" && "border border-slate-300 bg-transparent hover:bg-slate-100",
        variant === "ghost" && "hover:bg-slate-100",
        size === "default" && "h-10 px-4 py-2",
        size === "sm" && "h-9 px-3",
        size === "icon" && "h-10 w-10",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
});
Button.displayName = "Button";
export { Button };
EOF

# src/components/ui/badge.jsx
[ -f src/components/ui/badge.jsx ] || cat > src/components/ui/badge.jsx <<'EOF'
import * as React from "react";
import { cn } from "@/lib/utils";

function Badge({ className, variant = "default", children, ...props }) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors",
        variant === "default" && "bg-slate-900 text-white",
        variant === "secondary" && "bg-slate-100 text-slate-900",
        variant === "outline" && "border border-slate-300",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
export { Badge };
EOF

# src/App.jsx
[ -f src/App.jsx ] || cat > src/App.jsx <<'EOF'
import Portfolio from './components/portfolio/Portfolio';

function App() {
  return <Portfolio />;
}

export default App;
EOF

echo "Installing dependencies (may take a few minutes)..."
npm install tailwindcss @tailwindcss/vite clsx tailwind-merge class-variance-authority framer-motion lucide-react date-fns

echo "Building production bundle..."
npm run build

echo "Build finished. dist/ created."
echo "Next: choose a deploy option (Vercel recommended)."