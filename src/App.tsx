import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Orders from "./pages/Orders";
import OrderDetail from "./pages/OrderDetail";
import Pricing from "./pages/Pricing";
import Channels from "./pages/Channels";
import MarketSetup from "./pages/MarketSetup";
import Inventory from "./pages/Inventory";
import Marketing from "./pages/Marketing";
import Insights from "./pages/Insights";
import Reports from "./pages/Reports";
import Tools from "./pages/Tools";
import Network from "./pages/Network";
import Chat from "./pages/Chat";
import Engagements from "./pages/Engagements";
import EngagementDetail from "./pages/EngagementDetail";
import Finance from "./pages/Finance";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/engagements" element={<Engagements />} />
            <Route path="/engagement/:id" element={<EngagementDetail />} />
            <Route path="/products" element={<Products />} />
            <Route path="/portfolio" element={<Products />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/order/:id" element={<OrderDetail />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/channels" element={<Channels />} />
            <Route path="/finance" element={<Finance />} />
            <Route path="/market-setup" element={<MarketSetup />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/marketing" element={<Marketing />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/tools" element={<Tools />} />
            <Route path="/network" element={<Network />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
