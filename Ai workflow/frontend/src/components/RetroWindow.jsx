import { Heart } from 'lucide-react';

const RetroWindow = ({ children, title, className = "" }) => {
  return (
    <div className={`retro-window ${className}`}>
      <div className="retro-window-header">
        <div className="flex gap-1">
          <Heart className="heart-icon fill-secondary text-secondary" />
          <Heart className="heart-icon fill-accent text-accent" />
          <Heart className="heart-icon fill-secondary text-secondary" />
        </div>
        {title && (
          <span className="text-sm font-heading text-card-foreground">{title}</span>
        )}
        <div className="w-6 h-6 rounded-full bg-secondary/50 flex items-center justify-center">
          <span className="text-card-foreground text-xs">☽</span>
        </div>
      </div>
      <div className="retro-window-content bg-card">
        {children}
      </div>
    </div>
  );
};

export default RetroWindow;
