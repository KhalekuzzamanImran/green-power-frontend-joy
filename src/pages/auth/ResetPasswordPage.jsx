import { ResetPasswordForm } from "../../features/auth/components/ResetPasswordForm";
import { AuthShellLayout } from "../../layouts/AuthShellLayout";

export function ResetPasswordPage() {
  return (
    <AuthShellLayout
      title="Create a new password"
      description="Use your secure reset link to set a new password and return to the client portal."
    >
      <ResetPasswordForm />
    </AuthShellLayout>
  );
}
