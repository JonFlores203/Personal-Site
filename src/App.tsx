import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { lazy} from "react";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import ProjMead from "./pages/projects/meadmetrics.tsx";
import NotFound from "./pages/NotFound.tsx";

// Import Projs


// Importing Blogs
import FirstBlog from "./pages/blogs/thefirst.tsx";


const Index = lazy(() => import("./pages/Index.tsx"));  


const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path = "/" element={<Index />} />
         
         {/* Project Routes */}
          <Route path = "/projects/meadmetrics" element={<ProjMead />} />

          {/* Blog Routes */}
          <Route path = "/blogs/thefirst" element={<FirstBlog />} />
           {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path = "*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
