export const metadata = {
    title: "Currículo / Résumé",
    description: "Baixe o currículo em português ou inglês (PDF).",
}

import { Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getCvFiles } from '../../domain/cv';

export default function Page() {
    const files = getCvFiles();

    return (
        <section className="mx-auto flex w-full max-w-3xl flex-col items-center justify-center px-4 py-14 text-center sm:py-20 md:py-28">
            <p className="mb-3 text-xs font-medium uppercase tracking-widest text-muted-foreground">PDF • Currículo • Résumé</p>
            <h1 className="m-0 text-balance text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl [font-family:var(--font-display)]">
                Currículo / Résumé
            </h1>
            <p className="mt-5 max-w-[48ch] text-balance text-sm leading-relaxed text-muted-foreground sm:text-base">
                Escolha o idioma • Choose the language
            </p>

            <div className="mt-8 flex w-full flex-col gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:justify-center">
                {files.map((f) => (
                    <Button key={f.href} asChild size="lg" className="h-12 cursor-pointer px-7 text-base">
                        <a
                            href={f.href}
                            download={f.downloadName}
                            aria-label={f.ariaLabel}
                        >
                            <Download className="h-4 w-4" aria-hidden="true" />
                            {f.label}
                        </a>
                    </Button>
                ))}
            </div>

            <p className="mt-8 max-w-[52ch] text-balance text-xs leading-relaxed text-muted-foreground sm:text-sm">
                Arquivos PDF em <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-foreground">/public</code> como{' '}
                <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-foreground">cv-ptbr.pdf</code> e{' '}
                <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-foreground">cv-en.pdf</code>.
            </p>
        </section>
    );
}
