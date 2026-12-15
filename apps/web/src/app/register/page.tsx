import RegisterConversation from "@/components/auth/RegisterConversation";

export const viewport = { interactiveWidget: "resizes-content" as const };
export const metadata = {
  title: "Share your case",
  description: "Create your free Curavia account and get opinions and quotes from hospitals in India.",
  alternates: { canonical: "/register" },
};

export default function Register() {
  return <RegisterConversation />;
}
