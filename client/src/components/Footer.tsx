export default function Footer() {
  return (
    <footer className="py-8 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="mb-4" data-testid="copyright">
            &copy; 2025 Snehal Magdum. All rights reserved.
          </p>
          <p className="text-sm opacity-80" data-testid="built-with">
            Built with React.js and Material-UI
          </p>
        </div>
      </div>
    </footer>
  );
}
