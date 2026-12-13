import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useLanguage } from "@/hooks/useLanguage";

export const LanguageToggle = () => {
  const { language, toggleLanguage } = useLanguage();
  const label = language === "en" ? "Switch to Norwegian" : "Bytt til engelsk";
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="ghost" size="icon" onClick={toggleLanguage} aria-label={label}
          className="h-11 w-11 shrink-0 text-muted-foreground font-medium text-xs tracking-wide">
          <span aria-hidden="true">{language === "en" ? "EN" : "NO"}</span>
        </Button>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
};