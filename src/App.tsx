import AppRoutes from "./AppRoutes";
import Header from "./components/Header";
import { ThemeProvider } from "./components/ThemeProvider";
import ErrorBoundary from "./components/ErrorBoundary";

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <Header />
        <AppRoutes />
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
