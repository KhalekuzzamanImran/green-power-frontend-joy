import { LoginForm } from "../../features/auth/components/LoginForm";
import { AuthShellLayout } from "../../layouts/AuthShellLayout";

export function LoginPage() {
  return (
    <AuthShellLayout
      title="Login into your account"
      description="Real time service monitoring and management for your data center infrastructure."
    >
      <LoginForm />
    </AuthShellLayout>
  );
}
