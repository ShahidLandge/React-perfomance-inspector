
import { Link } from 'react-router-dom';

export function WelcomeBanner() {
  return (
    <div className="rounded-lg border-2 border-dashed border-inspector-accent/40 bg-inspector-accent/5 p-6">
      <h3 className="font-mono text-lg font-semibold text-white">
        What does this app do?
      </h3>
      <p className="mt-2 text-sm text-inspector-muted leading-relaxed">
        It shows you <strong className="text-white">how many times each React component re-renders</strong>.
        Too many re-renders can make your app slow. This tool helps you find and fix that.
      </p>

      <div className="mt-4 rounded bg-inspector-surface/80 p-4">
        <p className="font-mono text-sm font-medium text-white mb-2">
          Try it in 3 steps:
        </p>
        <ol className="space-y-2 text-sm text-inspector-muted">
          <li className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-inspector-accent/20 font-mono text-xs text-inspector-accent">1</span>
            Go to <Link to="/demos" className="text-inspector-accent hover:underline font-medium">Try it</Link>
          </li>
          <li className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-inspector-accent/20 font-mono text-xs text-inspector-accent">2</span>
            Click the buttons a few times
          </li>
          <li className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-inspector-accent/20 font-mono text-xs text-inspector-accent">3</span>
            Come back here — you&apos;ll see the numbers
          </li>
        </ol>
      </div>
    </div>
  );
}
