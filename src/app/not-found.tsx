"use client";

import { ErrorPage } from "@/components/error-page";
import { useI18n } from "@/lib/i18n";

export default function NotFound() {
	const { t } = useI18n();

	return (
		<ErrorPage
			code={t.notFound.title}
			subtitle={t.notFound.subtitle}
			title={t.notFound.question}
			description={
				<div className="space-y-3">
					<p>{t.notFound.devMessage}</p>
					<p>
						{t.notFound.jobMessage}{" "}
						<span className="font-semibold text-foreground">387</span>{" "}
						{t.notFound.attempts}
					</p>
				</div>
			}
			footnote={t.notFound.encouragement}
			actions={[
				{
					label: t.notFound.backHome,
					href: "/",
					variant: "default",
					icon: "home",
				},
				{
					label: t.notFound.getInTouch,
					href: "/contato",
					variant: "outline",
					icon: "mail",
				},
			]}
		/>
	);
}
