import LoginForm from "@/components/auth/LoginForm";

export const viewport = { interactiveWidget: "resizes-content" as const };
export const metadata = { title: "Sign in to Curavia" };

export default function Login() {
  return <LoginForm showDemo={process.env.NODE_ENV !== "production"} />;
}
