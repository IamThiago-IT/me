import type { ThemeEffect } from "@/lib/themes";
import { Snowfall } from "./effects/Snowfall";

type SeasonalAtmosphereProps = {
	effect?: ThemeEffect;
};

export function SeasonalAtmosphere({ effect }: SeasonalAtmosphereProps) {
	if (!effect) {
		return null;
	}

	switch (effect) {
		case "snow":
			return <Snowfall />;
		default:
			return null;
	}
}
