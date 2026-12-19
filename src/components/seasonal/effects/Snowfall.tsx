"use client";

import { useEffect, useMemo, useState } from "react";
import type { CSSProperties } from "react";

type Snowflake = {
	id: number;
	left: number;
	size: number;
	opacity: number;
	fallDuration: number;
	swayDuration: number;
	delay: number;
	blur: number;
	drift: number;
};

function createSnowflakes(count: number): Snowflake[] {
	// Deterministic seed so server/client markup stays stable.
	let seed = 20251201;
	const rand = () => {
		seed = (seed * 1664525 + 1013904223) % 4294967296;
		return seed / 4294967296;
	};

	return Array.from({ length: count }, (_, id) => {
		const size = 2 + rand() * 3.5;
		return {
			id,
			left: rand() * 100,
			size,
			opacity: 0.28 + rand() * 0.42,
			fallDuration: 12 + rand() * 14,
			swayDuration: 3 + rand() * 4,
			delay: -(rand() * 18),
			blur: rand() > 0.75 ? 0.8 : 0,
			drift: 10 + rand() * 22,
		};
	});
}

export function Snowfall() {
	const [canAnimate, setCanAnimate] = useState(false);
	const flakes = useMemo(() => createSnowflakes(22), []);

	useEffect(() => {
		const media = window.matchMedia("(prefers-reduced-motion: reduce)");
		const update = () => setCanAnimate(!media.matches);
		update();
		media.addEventListener("change", update);
		return () => media.removeEventListener("change", update);
	}, []);

	if (!canAnimate) {
		return null;
	}

	return (
		<div
			aria-hidden="true"
			className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
			data-seasonal-effect="snow"
		>
			{flakes.map((flake) => (
				<span
					key={flake.id}
					className="absolute top-[-12px]"
					style={
						{
							left: `${flake.left}%`,
							animation: `seasonal-snow-fall ${flake.fallDuration}s linear ${flake.delay}s infinite`,
							"--snow-drift": `${flake.drift}px`,
						} as CSSProperties
					}
				>
					<span
						className="seasonal-snowflake block rounded-full"
						style={{
							width: `${flake.size}px`,
							height: `${flake.size}px`,
							opacity: flake.opacity,
							filter: flake.blur > 0 ? `blur(${flake.blur}px)` : undefined,
							animation: `seasonal-snow-sway ${flake.swayDuration}s ease-in-out ${flake.delay}s infinite alternate`,
						}}
					/>
				</span>
			))}
		</div>
	);
}
