"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { AlertTriangle, ArrowLeft, Home, Mail, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

type ErrorPageAction = {
	label: string;
	href?: string;
	onClick?: () => void;
	variant?: "default" | "outline" | "ghost" | "secondary";
	icon?: "home" | "back" | "retry" | "mail";
};

type ErrorPageProps = {
	code: string;
	title: string;
	subtitle: string;
	description: ReactNode;
	actions: ErrorPageAction[];
	footnote?: ReactNode;
	detailsLabel?: string;
	details?: string;
};

function ActionIcon({ name }: { name: ErrorPageAction["icon"] }) {
	switch (name) {
		case "home":
			return <Home className="size-4" aria-hidden="true" />;
		case "back":
			return <ArrowLeft className="size-4" aria-hidden="true" />;
		case "retry":
			return <RefreshCw className="size-4" aria-hidden="true" />;
		case "mail":
			return <Mail className="size-4" aria-hidden="true" />;
		default:
			return null;
	}
}

export function ErrorPage({
	code,
	title,
	subtitle,
	description,
	actions,
	footnote,
	detailsLabel,
	details,
}: ErrorPageProps) {
	const [showDetails, setShowDetails] = useState(false);

	return (
		<div className="flex min-h-[calc(100svh-10rem)] items-center justify-center py-6 sm:py-10">
			<div className="w-full max-w-2xl">
				<div className="relative overflow-hidden rounded-2xl border border-border/70 bg-card/70 p-6 shadow-sm backdrop-blur-sm sm:p-10">
					<div
						className="pointer-events-none absolute -top-24 right-0 h-56 w-56 rounded-full bg-primary/10 blur-3xl"
						aria-hidden="true"
					/>
					<div
						className="pointer-events-none absolute -bottom-24 left-0 h-56 w-56 rounded-full bg-destructive/10 blur-3xl"
						aria-hidden="true"
					/>

					<div className="relative">
						<div className="mb-6 flex items-start justify-between gap-4">
							<div className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-background/70 px-3 py-1 text-xs font-medium tracking-wide text-muted-foreground">
								<span
									className="inline-block size-1.5 rounded-full bg-primary"
									aria-hidden="true"
								/>
								<span>{code}</span>
							</div>
							<div className="flex size-10 items-center justify-center rounded-xl border border-border/70 bg-background/70 text-muted-foreground">
								<AlertTriangle className="size-5" aria-hidden="true" />
							</div>
						</div>

						<p className="mb-3 text-sm font-medium text-muted-foreground">
							{subtitle}
						</p>
						<h1 className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
							{title}
						</h1>
						<p className="mt-4 max-w-xl text-pretty text-sm leading-6 text-muted-foreground sm:text-base">
							{description}
						</p>

						<div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
							{actions.map((action) => {
								const content = (
									<>
										<ActionIcon name={action.icon} />
										<span>{action.label}</span>
									</>
								);

								if (action.href) {
									return (
										<Button
											key={action.label}
											asChild
											variant={action.variant ?? "default"}
											className="sm:w-auto"
										>
											<Link href={action.href}>{content}</Link>
										</Button>
									);
								}

								return (
									<Button
										key={action.label}
										type="button"
										variant={action.variant ?? "default"}
										onClick={action.onClick}
										className="sm:w-auto"
									>
										{content}
									</Button>
								);
							})}
						</div>

						{footnote ? (
							<p className="mt-6 text-sm text-muted-foreground">{footnote}</p>
						) : null}

						{details ? (
							<div className="mt-6 border-t border-border/70 pt-4">
								<button
									type="button"
									onClick={() => setShowDetails((v) => !v)}
									className="text-sm font-medium text-foreground underline-offset-4 hover:underline"
									aria-expanded={showDetails}
								>
									{detailsLabel ?? "Details"}
								</button>
								{showDetails ? (
									<pre className="mt-3 overflow-x-auto rounded-lg border border-border/70 bg-muted/40 p-3 text-xs leading-5 text-muted-foreground">
										<code>{details}</code>
									</pre>
								) : null}
							</div>
						) : null}
					</div>
				</div>
			</div>
		</div>
	);
}
