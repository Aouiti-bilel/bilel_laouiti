'use client'
// import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
export function ThemeToggle() {
    const { theme, setTheme } = useTheme();
    console.log("Current theme:", theme);
    const toggleTheme = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        console.log("Theme changed to:", newTheme);
    };
    return (
        <button
            onClick={() => toggleTheme()}
            className="p-2 rounded-full bg-foreground text-background hover:bg-[#383838] dark:hover:bg-[#ccc] transition-colors"
            aria-label="Toggle Theme"
        >Toogle
        </button>
    );

} 
