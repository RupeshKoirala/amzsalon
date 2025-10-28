import leafLeft from "@assets/generated_images/Decorative_leaf_separator_left_d27c8e84.png";
import leafRight from "@assets/generated_images/Decorative_leaf_separator_right_baf0a844.png";

interface SectionDividerProps {
  text: string;
  className?: string;
}

export function SectionDivider({ text, className = "" }: SectionDividerProps) {
  return (
    <div className={`flex items-center justify-center gap-4 md:gap-6 ${className}`}>
      <img src={leafLeft} alt="" className="w-8 h-8 md:w-12 md:h-12 opacity-70" />
      <span className="font-serif italic text-lg md:text-xl text-primary tracking-wide">
        {text}
      </span>
      <img src={leafRight} alt="" className="w-8 h-8 md:w-12 md:h-12 opacity-70" />
    </div>
  );
}
