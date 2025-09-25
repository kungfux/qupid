import { ThemeProvider } from '@/components/theme-provider';

import './app.css';

function App() {
  document.title = 'Qupid';

  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <div
        id="app"
        className="flex flex-col items-center justify-center min-h-screen p-4 text-center"
      >
        <h1 className='text-2xl pb-8'>📢 Oops! Something went wrong.</h1>
        <p>
          If you see this message inside your browser, then something went
          wrong. 😿
        </p>
      </div>
    </ThemeProvider>
  );
}

export default App;
