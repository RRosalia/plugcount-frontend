import { Button } from "@/components/ui/button";
import { ArrowRight, BarChart3, Cpu, Zap } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      <header className="container mx-auto px-4 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Cpu className="h-6 w-6" />
          <span className="font-semibold text-lg">PlugCount</span>
        </div>
        <nav className="flex items-center gap-4">
          <Link href="/auth/login">
            <Button variant="ghost">Sign In</Button>
          </Link>
          <Link href="/auth/register">
            <Button>Get Started</Button>
          </Link>
        </nav>
      </header>

      <main className="container mx-auto px-4 py-20">
        <section className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Real-time metrics on your desk
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Display your YouTube subscribers, GitHub stars, Twitter followers, and more
            on a beautiful counter display.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/activate">
              <Button size="lg">
                Activate Device
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/auth/register">
              <Button size="lg" variant="outline">
                Create Account
              </Button>
            </Link>
          </div>
        </section>

        <section className="mt-32 grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center p-6">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
              <Zap className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Instant Setup</h3>
            <p className="text-muted-foreground">
              Connect your device in seconds with a simple 6-digit pairing code.
            </p>
          </div>
          <div className="text-center p-6">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
              <BarChart3 className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Multiple Integrations</h3>
            <p className="text-muted-foreground">
              Connect YouTube, GitHub, Twitter, Shopify, Stripe, and more.
            </p>
          </div>
          <div className="text-center p-6">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
              <Cpu className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Real-time Updates</h3>
            <p className="text-muted-foreground">
              Watch your numbers change in real-time as your audience grows.
            </p>
          </div>
        </section>
      </main>

      <footer className="container mx-auto px-4 py-8 mt-20 border-t">
        <div className="text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} PlugCount. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
