import { Heart, Menu, Shield, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";
import { Badge } from "@/components/ui/badge";

interface HeaderProps {
  isAnonymous?: boolean;
  onMenuClick?: () => void;
  currentLanguage?: string;
  onLanguageClick?: () => void;
}

export function Header({ isAnonymous = false, onMenuClick, currentLanguage = "EN", onLanguageClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center justify-between px-4">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={onMenuClick}
            data-testid="button-mobile-menu"
          >
            <Menu className="h-4 w-4" />
          </Button>
          
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Heart className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">Synapse</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {isAnonymous && (
            <Badge variant="outline" className="gap-1 text-xs">
              <Shield className="h-3 w-3" />
              Anonymous
            </Badge>
          )}
          
          <Button
            variant="ghost"
            size="sm"
            onClick={onLanguageClick}
            data-testid="button-language-toggle"
            className="gap-1 hover-elevate"
          >
            <Globe className="h-4 w-4" />
            {currentLanguage}
          </Button>
          
          <ThemeToggle />
          
          <Button data-testid="button-emergency" variant="destructive" size="sm" className="hidden md:inline-flex">
            Emergency Help
          </Button>
        </div>
      </div>
    </header>
  );
}