import { describe, expect, it } from "vitest";
import { render } from "vitest-browser-react";

import { SeasonalAtmosphere } from "@/components/seasonal/SeasonalAtmosphere";

describe("SeasonalAtmosphere", () => {
	it("renders nothing when there is no seasonal effect", async () => {
		await render(<SeasonalAtmosphere />);

		await expect
			.poll(() => document.querySelector("[data-seasonal-effect]"))
			.toBeNull();
	});

	it("renders the snowfall effect for the snow theme", async () => {
		await render(<SeasonalAtmosphere effect="snow" />);

		await expect
			.poll(() => document.querySelectorAll('[data-seasonal-effect="snow"] .seasonal-snowflake').length)
			.toBeGreaterThan(0);
	});
});
