import { ForgotPasswordForm } from "../../features/auth/components/ForgotPasswordForm";
import { AuthShellLayout } from "../../layouts/AuthShellLayout";

export function ForgotPasswordPage() {
  return (
    <AuthShellLayout
      title="Recover your password"
      description="Request a secure reset link and regain access to your Green Power EMS account."
    >
      <ForgotPasswordForm />
    </AuthShellLayout>
  );
}
