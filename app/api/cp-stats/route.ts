import { NextResponse } from 'next/server';

const CF_USER = 'ruchir_73';
const LC_USER = 'Ruchir73';

export async function GET() {
    const results: {
        codeforces: Record<string, unknown> | null;
        leetcode: Record<string, unknown> | null;
        errors: string[];
    } = {
        codeforces: null,
        leetcode: null,
        errors: [],
    };

    // Fetch Codeforces from custom stats API
    try {
        const cfRes = await fetch(
            `https://codeforces-stats.tashif.codes/${CF_USER}`,
            { next: { revalidate: 3600 } }
        );
        if (cfRes.ok) {
            const cfData = await cfRes.json();
            results.codeforces = cfData;
        } else {
            results.errors.push(`Codeforces API: ${cfRes.status}`);
        }
    } catch (e) {
        results.errors.push(`Codeforces fetch failed: ${(e as Error).message}`);
    }

    // Fetch LeetCode
    try {
        const lcRes = await fetch(`https://alfa-leetcode-api.onrender.com/userProfile/${LC_USER}`, { next: { revalidate: 3600 } });

        if (lcRes.ok) {
            const lcData = await lcRes.json();
            results.leetcode = {
                ...lcData,
                contestRating: null,
                maxRating: null
            };

            try {
                const contestRes = await fetch(`https://alfa-leetcode-api.onrender.com/${LC_USER}/contest`, { next: { revalidate: 3600 } });
                if (contestRes.ok) {
                    const contestData = await contestRes.json();
                    let maxRating = 0;
                    if (contestData.contestParticipation && Array.isArray(contestData.contestParticipation)) {
                        maxRating = Math.max(...contestData.contestParticipation.map((c: any) => c.rating || 0), 0);
                    }
                    if (maxRating === 0 && contestData.contestRating) {
                        maxRating = Math.round(contestData.contestRating);
                    }

                    if (results.leetcode) {
                        results.leetcode.contestRating = contestData.contestRating ? Math.round(contestData.contestRating) : null;
                        results.leetcode.maxRating = maxRating > 0 ? Math.round(maxRating) : null;
                    }
                } else {
                    results.errors.push(`LeetCode Contest API: ${contestRes.status}`);
                }
            } catch (e) {
                results.errors.push(`LeetCode Contest fetch failed: ${(e as Error).message}`);
            }
        } else {
            results.errors.push(`LeetCode Profile API: ${lcRes.status}`);
        }
    } catch (e) {
        results.errors.push(`LeetCode fetch failed: ${(e as Error).message}`);
    }

    return NextResponse.json(results);
}
