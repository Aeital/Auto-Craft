import { Settings } from 'lucide-react';

const Logo = ({ size = "default" }) => {
  const sizeClasses = {
    small: "text-xl md:text-2xl",
    default: "text-2xl md:text-4xl",
    large: "text-3xl md:text-5xl",
  };

  const iconSizes = {
    small: "w-5 h-5 md:w-6 md:h-6",
    default: "w-6 h-6 md:w-10 md:h-10",
    large: "w-8 h-8 md:w-12 md:h-12",
  };

  return (
    <div className="flex items-center gap-2">
      <div className="relative">
        <Settings className={`${iconSizes[size]} text-primary animate-pulse`} />
        <div className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full" />
      </div>
      <h1 className={`font-heading font-bold text-primary ${sizeClasses[size]}`}>
        Auto<span className="text-primary/80">Craft</span>
      </h1>
    </div>
  );
};

export default Logo;
