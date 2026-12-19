"use client";

import { useEffect } from "react";
import "./globals.css";

export default function GlobalError({
	error,
	reset,
}: {
	error: Error & { digest?: string };
	reset: () => void;
}) {
	useEffect(() => {
		console.error(error);
	}, [error]);

	return (
		<html lang="pt-BR">
			<body className="min-h-screen bg-background text-foreground antialiased">
				<main className="flex min-h-screen items-center justify-center px-4 py-10">
					<div className="w-full max-w-xl rounded-2xl border border-border/70 bg-card/80 p-6 shadow-sm sm:p-10">
						<div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/80 bg-background/70 px-3 py-1 text-xs font-medium tracking-wide text-muted-foreground">
							<span
								className="inline-block size-1.5 rounded-full bg-destructive"
								aria-hidden="true"
							/>
							<span>Erro crítico / Critical error</span>
						</div>

						<p className="mb-3 text-sm font-medium text-muted-foreground">
							A aplicação encontrou um problema inesperado.
						</p>
						<h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
							Algo deu errado
						</h1>
						<p className="mt-4 text-sm leading-6 text-muted-foreground sm:text-base">
							Não foi possível carregar esta página corretamente. Tente
							novamente. Se o problema continuar, volte para a página inicial.
						</p>
						<p className="mt-2 text-sm leading-6 text-muted-foreground">
							Something went wrong while loading the app. Please try again, or
							return to the home page.
						</p>

						<div className="mt-8 flex flex-col gap-3 sm:flex-row">
							<button
								type="button"
								onClick={reset}
								className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
							>
								Tentar novamente / Try again
							</button>
							{/* eslint-disable-next-line @next/next/no-html-link-for-pages -- global-error replaces the app shell; a plain anchor is the safest navigation fallback */}
							<a
								href="/"
								className="inline-flex h-10 items-center justify-center rounded-md border border-border bg-background px-5 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
							>
								Ir para a Home / Home
							</a>
						</div>

						{error.digest ? (
							<p className="mt-6 border-t border-border/70 pt-4 text-xs text-muted-foreground">
								Código de referência / Reference code:{" "}
								<code className="rounded bg-muted px-1.5 py-0.5">
									{error.digest}
								</code>
							</p>
						) : null}
					</div>
				</main>
			</body>
		</html>
	);
}
