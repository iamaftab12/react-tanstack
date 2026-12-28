export default function Footer() {
  return (
    <footer className="app-footer border-t py-4 text-center text-sm text-muted-foreground">
      <div className="mx-auto max-w-3xl space-y-1">
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua.
        </p>
        <p>
          Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi
          ut aliquip ex ea commodo consequat.
        </p>
        <p>&copy; {new Date().getFullYear()} Lorem Ipsum. All rights reserved.</p>
      </div>
    </footer>
  );
}
