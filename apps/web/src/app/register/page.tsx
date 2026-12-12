import RegisterConversation from "@/components/auth/RegisterConversation";

export const viewport = { interactiveWidget: "resizes-content" as const };
export const metadata = { title: "Create your Curavia account" };

export default function Register() {
  return <RegisterConversation />;
}
