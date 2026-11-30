import type {ListingData, ListingInfo, PackageMap} from "./types";
import {devListingData} from "./dev-data";

const fallbackListing: ListingInfo = {
    url: "",
    name: "VPM Repository",
};

/**
 * `site.json` is written by package-list-action next to index.json when the listing is
 * published, so the page only has to fetch it. `npm run dev` has no published file, which
 * falls back to the demo listing.
 */
export const loadListingData = async (): Promise<ListingData> => {
    try {
        const response = await fetch("./site.json");
        if (!response.ok) {
            throw new Error(`site.json returned ${response.status}`);
        }

        const data = (await response.json()) as Partial<ListingData>;

        return {
            listing: data.listing ?? fallbackListing,
            packages: (data.packages ?? {}) as PackageMap,
        };
    } catch (error) {
        if (import.meta.env.DEV) {
            return devListingData;
        }

        console.warn("Could not load site.json", error);
        return {listing: fallbackListing, packages: {}};
    }
};
