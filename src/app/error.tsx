"use client";

import { useEffect } from "react";
import { ErrorPage } from "@/components/error-page";
import { useI18n } from "@/lib/i18n";

export default function Error({
	error,
	reset,
}: {
	error: Error & { digest?: string };
	reset: () => void;
}) {
	const { t } = useI18n();

	useEffect(() => {
		console.error(error);
	}, [error]);

	const details = [
		error.digest ? `${t.errorPage.errorCode}: ${error.digest}` : null,
		error.message || null,
	]
		.filter(Boolean)
		.join("\n");

	return (
		<ErrorPage
			code="500"
			subtitle={t.errorPage.subtitle}
			title={t.errorPage.title}
			description={t.errorPage.description}
			footnote={t.errorPage.persistentHint}
			detailsLabel={t.errorPage.details}
			details={details || undefined}
			actions={[
				{
					label: t.errorPage.tryAgain,
					onClick: reset,
					variant: "default",
					icon: "retry",
				},
				{
					label: t.errorPage.backHome,
					href: "/",
					variant: "outline",
					icon: "home",
				},
				{
					label: t.errorPage.contact,
					href: "/contato",
					variant: "ghost",
					icon: "mail",
				},
			]}
		/>
	);
}
