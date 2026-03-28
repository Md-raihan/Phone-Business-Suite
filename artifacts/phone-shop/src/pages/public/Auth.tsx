import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Smartphone } from "lucide-react";

export function Auth() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen flex">
      {/* Visual side */}
      <div className="hidden lg:flex w-1/2 relative bg-slate-900 items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={`${import.meta.env.BASE_URL}images/auth-bg.png`} 
            alt="Auth Background" 
            className="w-full h-full object-cover opacity-60 mix-blend-screen"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
        </div>
        <div className="relative z-10 p-16 max-w-lg text-white">
          <div className="bg-white/10 p-3 rounded-2xl backdrop-blur-md inline-block mb-6 border border-white/20">
            <Smartphone className="w-8 h-8" />
          </div>
          <h1 className="text-5xl font-display font-bold leading-tight mb-6">
            Your connection to the <span className="text-primary">best devices.</span>
          </h1>
          <p className="text-lg text-slate-300">
            Join PhoneHub to track your orders, manage your trade-ins, and get exclusive early access to major device launches.
          </p>
        </div>
      </div>

      {/* Form side */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-12">
            <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
              <Smartphone className="w-5 h-5" />
            </div>
            <span className="font-display font-bold text-xl">PhoneHub</span>
          </div>

          <h2 className="text-3xl font-display font-bold mb-2">
            {isLogin ? "Welcome back" : "Create an account"}
          </h2>
          <p className="text-muted-foreground mb-8">
            {isLogin ? "Enter your details to access your account." : "Sign up to start shopping with PhoneHub."}
          </p>

          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            {!isLogin && (
              <div className="grid gap-2 animate-in fade-in slide-in-from-top-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" placeholder="John Doe" className="h-12 bg-slate-50" />
              </div>
            )}
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="m@example.com" className="h-12 bg-slate-50" />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                {isLogin && <a href="#" className="text-sm text-primary font-medium hover:underline">Forgot password?</a>}
              </div>
              <Input id="password" type="password" className="h-12 bg-slate-50" />
            </div>
            
            <Button className="w-full h-12 text-base font-bold shadow-lg shadow-primary/20 mt-4" type="submit">
              {isLogin ? "Sign In" : "Create Account"}
            </Button>
          </form>

          <div className="mt-8 text-center text-sm text-muted-foreground">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button 
              onClick={() => setIsLogin(!isLogin)} 
              className="text-primary font-bold hover:underline"
            >
              {isLogin ? "Sign up" : "Log in"}
            </button>
          </div>
          
          <div className="mt-12 text-center">
             <Link to="/admin" className="text-xs text-slate-400 hover:text-slate-600 border border-slate-200 rounded-full px-3 py-1">
               Go to Admin Dashboard (Demo)
             </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
