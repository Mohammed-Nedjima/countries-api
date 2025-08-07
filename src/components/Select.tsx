import { useState } from "react";
import { ChevronDown, Check } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

interface SelectProps {
  value?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  options: Array<{
    value: string;
    label: string;
  }>;
  className?: string;
}

const Select = ({
  value,
  onValueChange,
  placeholder = "Select an option",
  options,
  className
}: SelectProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const selectedOption = options.find((option) => option.value === value);

  const handleSelect = (optionValue: string) => {
    onValueChange?.(optionValue);
    setIsOpen(false);
  };

  const handleClear = () => {
    onValueChange?.("");
    setIsOpen(false);
  };

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <button
          className={cn(
            "flex items-center justify-between w-full px-6 py-4 bg-card text-foreground rounded-sm shadow-sm  transition-shadow duration-200 focus:outline-none ",
            className
          )}
        >
          <span
            className={cn(
              selectedOption ? "text-foreground" : "text-muted-foreground"
            )}
          >
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <ChevronDown
            className={cn(
              "h-4 w-4 text-foreground transition-transform duration-200",
              isOpen && "transform rotate-180"
            )}
          />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        className="w-[var(--radix-dropdown-menu-trigger-width)] bg-card border-border"
        sideOffset={8}
      >
        {value && (
          <DropdownMenuItem
            onClick={handleClear}
            className="text-foreground hover:bg-background hover:text-foreground cursor-pointer"
          >
            <span>All Regions</span>
          </DropdownMenuItem>
        )}
        {options.map((option) => (
          <DropdownMenuItem
            key={option.value}
            onClick={() => handleSelect(option.value)}
            className="text-foreground hover:bg-background hover:text-foreground cursor-pointer flex items-center justify-between"
          >
            <span>{option.label}</span>
            {value === option.value && <Check className="h-4 w-4" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default Select;
