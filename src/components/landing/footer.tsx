export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto max-w-7xl px-4 py-6 text-center">
        <p className="text-sm">
          © {new Date().getFullYear()} Natal Mágico. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
