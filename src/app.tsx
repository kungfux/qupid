import { ThemeProvider } from '@/components/theme-provider';

import './app.css';

function App() {
  document.title = 'Qupid';

  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <div id="app">
        <h1>📢 Oops! Something went wrong.</h1>
        <p>
          If you see this message inside your browser, then something went
          wrong. 😿
        </p>
      </div>
    </ThemeProvider>
  );
}

export default App;
