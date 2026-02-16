import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Logo from '../components/Logo';
import RetroWindow from '../components/RetroWindow';
import { ArrowLeft, Copy, Check, RefreshCw } from 'lucide-react';
import { callAPI } from '../api';          // ← import the api helper

const Output = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [copied, setCopied]     = useState(false);
  const [output, setOutput]     = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError]       = useState('');   // ← new: error state

  const { mode, tone, format, input } = location.state || {};

  // ── Fetch from real backend ──────────────────────────────────────────────────
  const fetchContent = async () => {
    setIsLoading(true);
    setError('');
    try {
      const result = await callAPI(mode, tone, format, input);
      setOutput(result);
    } catch (err) {
      setError(err.message || 'Failed to generate content. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!mode || !tone || !format || !input) {
      navigate('/');
      return;
    }
    fetchContent();
  }, []);                                  // runs once on mount

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleRegenerate = () => fetchContent(); // ← just calls API again

  const modeLabels = {
    summarize: 'Summary',
    content:   'Generated Content',
    caption:   'Caption',
  };

  return (
    <div className="min-h-screen bg-background px-4 py-6 md:py-8">
      <div className="max-w-4xl mx-auto">
        <header className="flex items-center justify-between mb-6 md:mb-10">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-primary hover:opacity-80 transition-opacity"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-body hidden md:inline">Back</span>
          </button>
          <Logo size="small" />
          <div className="w-16" />
        </header>

        <main className="space-y-6">
          <div className="text-center">
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-primary mb-2">
              Your {modeLabels[mode]}
            </h2>
            <p className="text-foreground/80 font-body">
              {tone} tone • {format} format
            </p>
          </div>

          <RetroWindow title="Output" className="min-h-[300px]">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center h-48 gap-4">
                <div className="w-12 h-12 border-4 border-window-pink border-t-window-border rounded-full animate-spin" />
                <p className="text-card-foreground font-body">Generating your content...</p>
              </div>

            ) : error ? (                  // ← show error if API fails
              <div className="flex flex-col items-center justify-center h-48 gap-4">
                <p className="text-red-500 font-body text-center">{error}</p>
                <button onClick={handleRegenerate} className="btn-retro-secondary">
                  Try Again
                </button>
              </div>

            ) : (
              <div className="space-y-4">
                <div className="bg-card-foreground/5 rounded-lg p-4 min-h-[200px]">
                  <pre className="whitespace-pre-wrap font-body text-card-foreground leading-relaxed">
                    {output}
                  </pre>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <button
                    onClick={handleCopy}
                    className="btn-retro-primary flex items-center justify-center gap-2"
                  >
                    {copied ? <><Check className="w-5 h-5" />Copied!</> 
                             : <><Copy className="w-5 h-5" />Copy to Clipboard</>}
                  </button>

                  <button
                    onClick={handleRegenerate}
                    className="btn-retro-secondary flex items-center justify-center gap-2"
                  >
                    <RefreshCw className="w-5 h-5" />
                    Regenerate
                  </button>
                </div>
              </div>
            )}
          </RetroWindow>

          <div className="flex justify-center pt-4">
            <button
              onClick={() => navigate('/')}
              className="text-primary hover:opacity-80 transition-opacity font-body underline"
            >
              Start Over
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Output;