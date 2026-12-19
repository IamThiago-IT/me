"use client";

import { MetadataSetter } from "@/components/MetadataSetter";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import Link from "next/link";

declare global {
	interface Window {
		gtag?: (...args: unknown[]) => void;
	}
}

export default function Home() {
	const { t } = useI18n();

	return (
		<div className="w-full bg-background">
			<MetadataSetter title="Home" />
			<section
				aria-labelledby="home-title"
				className="mx-auto max-w-4xl py-14 text-center sm:py-20 md:py-28"
			>
				<h1
					id="home-title"
					className="mx-auto max-w-4xl text-balance text-[clamp(2.75rem,7vw,5.5rem)] font-semibold leading-[1.05] tracking-tight text-foreground [font-family:var(--font-display)]"
				>
					{t.home.intro} Thiago
				</h1>
				<p className="mx-auto mt-6 max-w-[60ch] text-balance text-base leading-relaxed text-muted-foreground sm:mt-7 sm:text-lg sm:leading-8">
					{t.home.description}
				</p>
				<div className="flex w-full flex-col gap-3 px-1 pt-8 sm:mx-auto sm:w-auto sm:flex-row sm:justify-center">
					<Button asChild size="lg" className="h-12 px-7 text-base">
						<Link
							href="/projetos"
							onClick={() =>
								window.gtag?.("event", "cta_click", {
									event_category: "engagement",
									event_label: "view_work",
								})
							}
						>
							{t.home.viewWork}
						</Link>
					</Button>
					<Button
						asChild
						variant="outline"
						size="lg"
						className="h-12 px-7 text-base"
					>
						<Link
							href="/contato"
							onClick={() =>
								window.gtag?.("event", "cta_click", {
									event_category: "engagement",
									event_label: "talk_to_me",
								})
							}
						>
							{t.home.talkToMe}
						</Link>
					</Button>
				</div>
			</section>
		</div>
	);
}
