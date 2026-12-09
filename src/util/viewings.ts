import type { Entry } from "../types";

export interface Viewing {
	entry: Entry;
	date: string;
	rating?: number;
	rewatch: boolean;
	/** "S1E4" for a series entry. Absent for films, which have no episode. */
	episode?: string;
}

/** Flatten watch history — films and series alike — into one dated stream. */
export function viewings(entries: Entry[], year?: number): Viewing[] {
	const out: Viewing[] = [];
	for (const entry of entries) {
		for (const w of entry.watched) {
			if (!w.date) continue;
			if (year && !w.date.startsWith(String(year))) continue;
			out.push({ entry, date: w.date, rating: w.rating ?? undefined, rewatch: w.rewatch === true });
		}

		if (entry.type === "tv" && entry.lastWatched?.date) {
			const date = entry.lastWatched.date;
			if (!year || date.startsWith(String(year))) {
				out.push({
					entry,
					date,
					rating: entry.rating ?? undefined,
					rewatch: false,
					episode: `S${entry.lastWatched.season}E${entry.lastWatched.episode}`,
				});
			}
		}
	}
	return out.sort((a, b) => b.date.localeCompare(a.date));
}
