const QUERY = `
query getUserProfile($username: String!) {
  matchedUser(username: $username) {
    username
    badges {
      displayName
      creationDate
    }
    submitStats: submitStatsGlobal {
      acSubmissionNum {
        difficulty
        count
      }
    }
  }
  recentAcSubmissionList(username: $username, limit: 20) {
    title
    titleSlug
    timestamp
  }
}
`;

export default async function handler(req, res) {
  const username = "Saimon98";

  try {
    const response = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: "https://leetcode.com",
        "User-Agent": "Mozilla/5.0",
      },
      body: JSON.stringify({
        query: QUERY,
        variables: { username },
      }),
    });

    if (!response.ok) {
      return res.status(502).json({ error: "LeetCode API request failed" });
    }

    const json = await response.json();
    const user = json?.data?.matchedUser;
    if (!user) {
      return res.status(404).json({ error: "LeetCode user not found" });
    }

    const statsMap = {};
    for (const item of user.submitStats?.acSubmissionNum || []) {
      statsMap[item.difficulty] = item.count;
    }

    const payload = {
      username: user.username,
      profileUrl: `https://leetcode.com/u/${user.username}/`,
      lastSynced: new Date().toISOString(),
      badges: (user.badges || []).map((b) => ({
        displayName: b.displayName,
        creationDate: b.creationDate,
      })),
      stats: {
        total: statsMap.All ?? 0,
        easy: statsMap.Easy ?? 0,
        medium: statsMap.Medium ?? 0,
        hard: statsMap.Hard ?? 0,
      },
      recentSubmissions: (json?.data?.recentAcSubmissionList || []).map((r) => ({
        title: r.title,
        slug: r.titleSlug,
        url: `https://leetcode.com/problems/${r.titleSlug}/`,
        timestamp: r.timestamp,
      })),
    };

    res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=600");
    return res.status(200).json(payload);
  } catch (err) {
    return res.status(500).json({ error: "Failed to fetch LeetCode data" });
  }
}
