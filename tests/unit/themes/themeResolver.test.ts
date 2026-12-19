import { describe, expect, it } from "vitest";

import { createThemeConfig, resolveTheme } from "@/lib/themes";

describe("resolveTheme", () => {
	const config = createThemeConfig();

	it("selects the natal theme during the Christmas season", async () => {
		const resolution = await resolveTheme(
			{
				now: new Date("2026-12-10T12:00:00-03:00"),
				locale: "pt-BR",
			},
			config,
		);

		expect(resolution.source).toBe("schedule");
		expect(resolution.theme.id).toBe("natal");
		expect(resolution.theme.effect).toBe("snow");
	});

	it("keeps the natal theme active on Christmas day", async () => {
		const resolution = await resolveTheme(
			{
				now: new Date("2026-12-25T12:00:00-03:00"),
				locale: "pt-BR",
			},
			config,
		);

		expect(resolution.theme.id).toBe("natal");
	});

	it("falls back to default outside seasonal windows", async () => {
		const resolution = await resolveTheme(
			{
				now: new Date("2026-11-30T12:00:00-03:00"),
				locale: "pt-BR",
			},
			config,
		);

		expect(resolution.source).toBe("fallback");
		expect(resolution.theme.id).toBe("default");
		expect(resolution.theme.effect).toBeUndefined();
	});
});
