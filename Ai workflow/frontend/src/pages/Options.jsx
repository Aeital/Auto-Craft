import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Logo from '../components/Logo';
import RetroWindow from '../components/RetroWindow';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const tones = [
  { id: 'neutral', label: 'Neutral' },
  { id: 'formal', label: 'Formal' },
  { id: 'casual', label: 'Casual' },
  { id: 'friendly', label: 'Friendly' },
  { id: 'professional', label: 'Professional' },
  { id: 'persuasive', label: 'Persuasive' },
];

const formats = {
  summarize: [
    { id: 'paragraph', label: 'Paragraph' },
    { id: 'bullets', label: 'Bullet Points' },
    { id: 'numbered', label: 'Numbered List' },
  ],
  default: [
    { id: 'paragraph', label: 'Paragraph' },
    { id: 'bullets', label: 'Bullet Points' },
    { id: 'numbered', label: 'Numbered List' },
    { id: 'short', label: 'Short Version' },
    { id: 'detailed', label: 'Detailed Version' },
  ],
};

const modeLabels = {
  summarize: 'Summarize',
  content: 'Content Generator',
  caption: 'Caption Generator',
};

const Options = () => {
  const { mode } = useParams();
  const navigate = useNavigate();
  const [selectedTone, setSelectedTone] = useState('');
  const [selectedFormat, setSelectedFormat] = useState('');
  const [inputText, setInputText] = useState('');

  const handleGenerate = () => {
    if (!selectedTone || !selectedFormat || !inputText.trim()) return;
    
    navigate('/output', {
      state: {
        mode,
        tone: selectedTone,
        format: selectedFormat,
        input: inputText,
      },
    });
  };

  const isValid = selectedTone && selectedFormat && inputText.trim();

  return (
    <div className="min-h-screen bg-background px-4 py-6 md:py-8">
      <div className="max-w-4xl mx-auto">
        <header className="flex items-center justify-between mb-6 md:mb-10">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-primary hover:opacity-80 transition-opacity"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-body hidden md:inline">Back</span>
          </button>
          <Logo size="small" />
          <div className="w-16" />
        </header>

        <main className="space-y-6 md:space-y-8">
          <div className="text-center">
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-primary mb-2">
              {modeLabels[mode]}
            </h2>
            <p className="text-foreground/80 font-body">
              Configure your preferences below
            </p>
          </div>

          <RetroWindow title="Your Input">
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={
                mode === 'summarize'
                  ? 'Paste the text you want to summarize...'
                  : mode === 'content'
                  ? 'Describe your content idea...'
                  : 'Describe your post or image...'
              }
              className="w-full h-32 md:h-40 p-3 rounded-lg border-2 border-window-border bg-card text-card-foreground font-body resize-none focus:outline-none focus:ring-2 focus:ring-window-pink"
            />
          </RetroWindow>

          <RetroWindow title="Select Tone">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {tones.map((tone) => (
                <button
                  key={tone.id}
                  onClick={() => setSelectedTone(tone.id)}
                  className={`option-card text-center font-body font-medium text-card-foreground ${
                    selectedTone === tone.id ? 'selected' : ''
                  }`}
                >
                  {tone.label}
                </button>
              ))}
            </div>
          </RetroWindow>

          <RetroWindow title="Select Format">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {(formats[mode] || formats.default).map((format) => (
                <button
                  key={format.id}
                  onClick={() => setSelectedFormat(format.id)}
                  className={`option-card text-center font-body font-medium text-card-foreground ${
                    selectedFormat === format.id ? 'selected' : ''
                  }`}
                >
                  {format.label}
                </button>
              ))}
            </div>
          </RetroWindow>

          <div className="flex justify-center pt-4">
            <button
              onClick={handleGenerate}
              disabled={!isValid}
              className={`btn-retro-primary flex items-center gap-2 text-lg ${
                !isValid ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              Generate
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Options;
