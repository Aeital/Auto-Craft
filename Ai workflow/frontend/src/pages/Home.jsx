import Logo from '../components/Logo';
import ModeCard from '../components/ModeCard';

const modes = [
  {
    mode: 'summarize',
    title: 'Summarize',
    description: 'Turn long text into short, clear summaries.',
  },
  {
    mode: 'content',
    title: 'Content Generator',
    description: 'Create ready-to-use content from a simple idea.',
  },
  {
    mode: 'caption',
    title: 'Caption Generator',
    description: 'Create captions for social media and posts.',
  },
];

const Home = () => {
  return (
    <div className="min-h-screen bg-background px-4 py-8 md:py-12">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-8 md:mb-16">
          <div className="flex justify-center mb-4">
            <Logo size="large" />
          </div>
          <p className="text-lg md:text-xl text-foreground font-body">
            Turn your ideas into ready to use content in seconds!
          </p>
        </header>

        <main className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
          {modes.map((item) => (
            <div key={item.mode}>
              <ModeCard {...item} />
            </div>
          ))}
        </main>
      </div>
    </div>
  );
};

export default Home;
