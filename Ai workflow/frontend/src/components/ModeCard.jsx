import { useNavigate } from 'react-router-dom';
import RetroWindow from './RetroWindow';
import { FileText, Sparkles, MessageCircle } from 'lucide-react';

const icons = {
  summarize: FileText,
  content: Sparkles,
  caption: MessageCircle,
};

const ModeCard = ({ mode, title, description }) => {
  const navigate = useNavigate();
  const Icon = icons[mode];

  const handleClick = () => {
    navigate(`/options/${mode}`);
  };

  return (
    <RetroWindow className="cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,239,239,0.6)] active:scale-95">
      <button
        onClick={handleClick}
        className="w-full h-full flex flex-col items-center justify-center gap-4 p-4 md:p-6 min-h-[180px] md:min-h-[220px]"
      >
        <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-background flex items-center justify-center">
          <Icon className="w-8 h-8 md:w-10 md:h-10 text-primary" />
        </div>
        <div className="text-center">
          <h3 className="font-heading text-lg md:text-xl font-bold text-card-foreground mb-2">
            {title}
          </h3>
          <p className="text-sm md:text-base text-card-foreground/70 font-body">
            {description}
          </p>
        </div>
      </button>
    </RetroWindow>
  );
};

export default ModeCard;
