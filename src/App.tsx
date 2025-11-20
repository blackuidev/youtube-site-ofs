import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Header, Sidebar } from "@/components/layout";
import HomePage from "@/pages/Home";
import WatchPage from "@/pages/Watch";
import NotFound from "@/pages/NotFound";

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-background text-foreground">
        <Header />
        <div className="flex flex-1 pt-16"> {/* pt-16 to account for fixed header height */}
          <Sidebar />
          <main className="flex-1 p-4 overflow-y-auto">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/watch/:id" element={<WatchPage />} />
              {/* Add more routes here as needed */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
