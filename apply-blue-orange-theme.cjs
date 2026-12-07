const fs = require('fs');
const path = require('path');

// 1. UPDATE index.css
const cssPath = path.resolve(__dirname, 'src/index.css');
const cssContent = `@import "tailwindcss";

:root {
  font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  --card: 0 0% 100%;
  --card-foreground: 222.2 84% 4.9%;
  --popover: 0 0% 100%;
  --popover-foreground: 222.2 84% 4.9%;
  --primary: 215 73% 16%; /* Deep Navy Blue #0b2546 */
  --primary-foreground: 0 0% 100%;
  --secondary: 24 94% 50%; /* Vibrant Orange #ea580c */
  --secondary-foreground: 0 0% 100%;
  --muted: 210 40% 96.1%;
  --muted-foreground: 215.4 16.3% 46.9%;
  --accent: 24 94% 50%; /* Vibrant Orange #ea580c */
  --accent-foreground: 0 0% 100%;
  --destructive: 0 84.2% 60.2%;
  --destructive-foreground: 210 40% 98%;
  --border: 214.3 31.8% 91.4%;
  --input: 214.3 31.8% 91.4%;
  --ring: 24 94% 50%;
  --radius: 0.75rem;

  --navy-dark: #07192f;
  --navy: #0b2546;
  --navy-light: #163a66;
  --orange: #ea580c;
  --orange-hover: #c2410c;
  --orange-light: #fff7ed;
}

@theme {
  --color-background: hsl(var(--background));
  --color-foreground: hsl(var(--foreground));
  --color-card: hsl(var(--card));
  --color-card-foreground: hsl(var(--card-foreground));
  --color-popover: hsl(var(--popover));
  --color-popover-foreground: hsl(var(--popover-foreground));
  --color-primary: hsl(var(--primary));
  --color-primary-foreground: hsl(var(--primary-foreground));
  --color-secondary: hsl(var(--secondary));
  --color-secondary-foreground: hsl(var(--secondary-foreground));
  --color-muted: hsl(var(--muted));
  --color-muted-foreground: hsl(var(--muted-foreground));
  --color-accent: hsl(var(--accent));
  --color-accent-foreground: hsl(var(--accent-foreground));
  --color-destructive: hsl(var(--destructive));
  --color-destructive-foreground: hsl(var(--destructive-foreground));
  --color-border: hsl(var(--border));
  --color-input: hsl(var(--input));
  --color-ring: hsl(var(--ring));
}

body {
  margin: 0;
  background-color: #f8fafc;
  color: #0f172a;
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

#root {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* Global button hover effect: turn vibrant orange on hover */
button:not([disabled]):hover {
  background-color: #ea580c !important;
  color: #ffffff !important;
  border-color: #ea580c !important;
  transition: all 0.2s ease-in-out !important;
}

button:not([disabled]):hover svg {
  stroke: #ffffff !important;
}

/* Custom scrollbars with orange thumb */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f5f9;
}

::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #ea580c;
}
`;
fs.writeFileSync(cssPath, cssContent, 'utf8');
console.log('Updated index.css');
