import { Navigate, Outlet, Route, Routes } from "react-router-dom";

import { AuthenticatedClientGuard, PublicOnlyGuard } from "../features/auth/components/RouteGuards";
import { DashboardLayout } from "../layouts/DashboardLayout";
import { ForgotPasswordPage } from "../pages/auth/ForgotPasswordPage";
import { LoginPage } from "../pages/auth/LoginPage";
import { ResetPasswordPage } from "../pages/auth/ResetPasswordPage";
import { ClientDashboardPage } from "../pages/dashboard/ClientDashboardPage";
import { BessSourcePage } from "../pages/dashboard/BessSourcePage";
import { GridSourcePage } from "../pages/dashboard/GridSourcePage";
import { DgSourcePage } from "../pages/dashboard/DgSourcePage";
import { SolarSourcePage } from "../pages/dashboard/SolarSourcePage";
import { AlertsPage } from "../pages/dashboard/AlertsPage";
import { SupportPage } from "../pages/dashboard/SupportPage";
import { ResidenceDashboardPage } from "../pages/dashboard/ResidenceDashboardPage";
import { InverterPage } from "../pages/dashboard/InverterPage";
import { ApartmentDashboardPage } from "../pages/dashboard/ApartmentDashboardPage";

function PublicLayout() {
  return (
    <PublicOnlyGuard>
      <Outlet />
    </PublicOnlyGuard>
  );
}

function ClientLayout() {
  return (
    <AuthenticatedClientGuard>
      <DashboardLayout>
        <Outlet />
      </DashboardLayout>
    </AuthenticatedClientGuard>
  );
}

export function AppRouter() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<LoginPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route
          path="/reset-password/:uid/:token"
          element={<ResetPasswordPage />}
        />
      </Route>

      <Route element={<ClientLayout />}>
        <Route path="/dashboard" element={<ClientDashboardPage />} />
        <Route path="/dashboard/bess" element={<BessSourcePage />} />
        <Route path="/dashboard/grid" element={<GridSourcePage />} />
        <Route path="/dashboard/dg" element={<DgSourcePage />} />
        <Route path="/dashboard/solar" element={<SolarSourcePage />} />
        <Route path="/dashboard/alerts" element={<AlertsPage />} />
        <Route path="/dashboard/support" element={<SupportPage />} />
        <Route path="/dashboard/residence" element={<ResidenceDashboardPage />} />
        <Route path="/dashboard/inverter" element={<InverterPage />} />
        <Route path="/dashboard/residence/apartment" element={<ApartmentDashboardPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
