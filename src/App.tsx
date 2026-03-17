import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

// Public
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import SearchPage from "./pages/public/SearchPage.tsx";
import OfficeDetailPage from "./pages/public/OfficeDetailPage.tsx";
import RegisterPage from "./pages/public/RegisterPage.tsx";
import BlogPage from "./pages/public/BlogPage.tsx";
import LoginPage from "./pages/public/LoginPage.tsx";
import AppointmentPage from "./pages/public/AppointmentPage.tsx";

// Directory Portal
import DirectoryDashboard from "./pages/directory/DirectoryDashboard.tsx";
import DirectoryOffices from "./pages/directory/DirectoryOffices.tsx";
import DirectoryRequests from "./pages/directory/DirectoryRequests.tsx";
import DirectoryVideos from "./pages/directory/DirectoryVideos.tsx";

// Office Portal
import OfficeDashboard from "./pages/office/OfficeDashboard.tsx";
import OfficeAppointments from "./pages/office/OfficeAppointments.tsx";
import OfficePatients from "./pages/office/OfficePatients.tsx";
import OfficeLeads from "./pages/office/OfficeLeads.tsx";
import OfficeSMSLogs from "./pages/office/OfficeSMSLogs.tsx";
import OfficeCallLogs from "./pages/office/OfficeCallLogs.tsx";
import OfficeWebformLogs from "./pages/office/OfficeWebformLogs.tsx";
import OfficeChatLogs from "./pages/office/OfficeChatLogs.tsx";
import OfficePatientTracking from "./pages/office/OfficePatientTracking.tsx";
import OfficeSettings from "./pages/office/OfficeSettings.tsx";

// DF Portal
import DFDashboard from "./pages/df/DFDashboard.tsx";
import DFUsers from "./pages/df/DFUsers.tsx";
import DFOffices from "./pages/df/DFOffices.tsx";
import DFBillings from "./pages/df/DFBillings.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route path="/" element={<Index />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/office/:id" element={<OfficeDetailPage />} />
          <Route path="/office/:id/appointment" element={<AppointmentPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/login" element={<LoginPage />} />

          {/* Directory Portal */}
          <Route path="/directory" element={<DirectoryDashboard />} />
          <Route path="/directory/offices" element={<DirectoryOffices />} />
          <Route path="/directory/requests" element={<DirectoryRequests />} />
          <Route path="/directory/videos" element={<DirectoryVideos />} />

          {/* Office Portal */}
          <Route path="/office-portal" element={<OfficeDashboard />} />
          <Route path="/office-portal/appointments" element={<OfficeAppointments />} />
          <Route path="/office-portal/patients" element={<OfficePatients />} />
          <Route path="/office-portal/leads" element={<OfficeLeads />} />
          <Route path="/office-portal/logs/sms" element={<OfficeSMSLogs />} />
          <Route path="/office-portal/logs/calls" element={<OfficeCallLogs />} />
          <Route path="/office-portal/logs/webforms" element={<OfficeWebformLogs />} />
          <Route path="/office-portal/logs/chat" element={<OfficeChatLogs />} />
          <Route path="/office-portal/tracking" element={<OfficePatientTracking />} />
          <Route path="/office-portal/settings" element={<OfficeSettings />} />

          {/* DF Portal (Super Admin) */}
          <Route path="/df-portal" element={<DFDashboard />} />
          <Route path="/df-portal/users" element={<DFUsers />} />
          <Route path="/df-portal/offices" element={<DFOffices />} />
          <Route path="/df-portal/billings" element={<DFBillings />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
