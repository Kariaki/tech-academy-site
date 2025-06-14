import { Toaster } from "@/components/ui/toaster";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // This layout could eventually include shared dashboard navigation or authentication checks.
  // For now, it's a simple wrapper.
  return (
    <div className="min-h-screen bg-background">
      {children}
      <Toaster />
    </div>
  )
}
