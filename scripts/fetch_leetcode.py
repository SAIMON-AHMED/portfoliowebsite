"""Fetch LeetCode profile stats and recent accepted submissions via GraphQL."""

import json
import os
import urllib.request
from datetime import datetime, timezone

OUT_PATH = os.path.join(os.path.dirname(__file__), "..", "src", "data", "leetcode.json")
HANDLES = ["Saimon98", "SAIMON-AHMED", "SaimonAhmed"]

QUERY = """
query getUserProfile($username: String!) {
  matchedUser(username: $username) {
    username
    profile {
      ranking
      reputation
    }
    submitStats: submitStatsGlobal {
      acSubmissionNum {
        difficulty
        count
        submissions
      }
    }
  }
  recentAcSubmissionList(username: $username, limit: 20) {
    id
    title
    titleSlug
    timestamp
  }
}
"""


def fetch_leetcode(handle: str) -> dict | None:
    payload = json.dumps({"query": QUERY, "variables": {"username": handle}}).encode("utf-8")
    req = urllib.request.Request(
        "https://leetcode.com/graphql",
        data=payload,
        headers={
            "Content-Type": "application/json",
            "Referer": "https://leetcode.com",
            "User-Agent": "Mozilla/5.0",
        },
    )
    with urllib.request.urlopen(req, timeout=12) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    return data.get("data")


def main() -> None:
    existing = {}
    if os.path.exists(OUT_PATH):
        with open(OUT_PATH, "r", encoding="utf-8") as f:
            existing = json.load(f)

    for handle in HANDLES:
        try:
            data = fetch_leetcode(handle)
            user = (data or {}).get("matchedUser")
            if not user:
                continue
            stats = {item["difficulty"]: item["count"] for item in user["submitStats"]["acSubmissionNum"]}
            recent = data.get("recentAcSubmissionList") or []
            if stats.get("All", 0) > 0 or recent:
                existing["username"] = user["username"]
                existing["profileUrl"] = f"https://leetcode.com/u/{user['username']}/"
                existing["lastSynced"] = datetime.now(timezone.utc).isoformat()
                existing["stats"] = {
                    "total": stats.get("All", 0),
                    "easy": stats.get("Easy", 0),
                    "medium": stats.get("Medium", 0),
                    "hard": stats.get("Hard", 0),
                }
                existing["recentSubmissions"] = [
                    {
                        "title": r["title"],
                        "slug": r["titleSlug"],
                        "url": f"https://leetcode.com/problems/{r['titleSlug']}/",
                        "timestamp": r["timestamp"],
                    }
                    for r in recent
                ]
                with open(OUT_PATH, "w", encoding="utf-8") as f:
                    json.dump(existing, f, indent=2)
                print(f"Updated {OUT_PATH} for {user['username']}")
                return
        except Exception as exc:
            print(f"Skipping {handle}: {exc}")

    print("No public submissions returned from LeetCode GraphQL; retaining curated fallback in src/data/leetcode.json.")


if __name__ == "__main__":
    main()
