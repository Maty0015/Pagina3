import { Logo } from '../logo';

export function Footer() {
  return (
    <footer className="border-t bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
        <Logo />
        <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
          © {new Date().getFullYear()} La Ira del Nahuel Concepción TCG Store.
          Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
