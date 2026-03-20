/**
 * AuroraBg
 * Fixed, full-viewport animated ambient background.
 * Orbs are driven by pure CSS animations defined in globals.css,
 * so there's zero client-side JS cost.
 */
export function AuroraBg() {
	return (
		<div className="aurora-bg" aria-hidden="true">
			<div className="aurora-orb aurora-orb-1" />
			<div className="aurora-orb aurora-orb-2" />
			<div className="aurora-orb aurora-orb-3" />
			<div className="aurora-orb aurora-orb-4" />
		</div>
	);
}
