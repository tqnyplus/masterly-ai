import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import { ThemeProvider } from "./lib/themeProvider";
import { AuthProvider } from "./lib/AuthContext";
import AppLayout from "./components/layout/AppLayout";
import Dashboard from "./pages/Dashboard";
import Articles from "./pages/Articles";
import Favorites from "./pages/Favorites";
import CategoryTools from "./pages/CategoryTools";
import ArticleGenerator from "./pages/tools/ArticleGenerator";
import GenericAITool from "./pages/tools/GenericAITool";
import UserProfile from "./pages/profile/UserProfile";
import MemberDashboard from "./pages/profile/MemberDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";
import PageNotFound from "./lib/PageNotFound";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <BrowserRouter>
            <Toaster position="top-center" richColors dir="rtl" />
            <Routes>
              <Route element={<AppLayout />}>
                <Route index element={<Dashboard />} />
                <Route path="articles" element={<Articles />} />
                <Route path="favorites" element={<Favorites />} />
                <Route path="tools/ai-articles/article-generator" element={<ArticleGenerator />} />
                <Route path="tools/:categoryId/:toolId" element={<GenericAITool />} />
                <Route path="tools/:categoryId" element={<CategoryTools />} />
                <Route path="profile" element={<UserProfile />} />
                <Route path="dashboard" element={<MemberDashboard />} />
                <Route path="admin" element={<AdminDashboard />} />
                <Route path="*" element={<PageNotFound />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
