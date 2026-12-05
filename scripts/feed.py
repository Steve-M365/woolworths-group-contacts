#!/usr/bin/env python3
"""
Generate RSS, JSON Feed, and CSV updates from CHANGELOG.md and STATUS.md.
Python 3.11+ stdlib only. Writes files atomically.
"""

import csv
import io
import json
import os
import re
import sys
import tempfile
from datetime import datetime, timezone
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
CHANGELOG_PATH = REPO_ROOT / "CHANGELOG.md"
STATUS_PATH = REPO_ROOT / "STATUS.md"
DOCS_DIR = REPO_ROOT / "docs"
DOCS_DIR.mkdir(exist_ok=True)

FEED_TITLE = "Woolworths Group Cyber Incident — Repo Updates"
FEED_DESCRIPTION = "Updates to the Woolworths Group public contacts and accountability kit"
FEED_LINK = "https://steve-m365.github.io/woolworths-group-contacts/"


def get_commit_hash() -> str:
    try:
        return os.popen("git rev-parse --short HEAD").read().strip()
    except Exception:
        return "unknown"


def get_now_rfc2822() -> str:
    return datetime.now(timezone.utc).strftime("%a, %d %b %Y %H:%M:%S +0000")


def get_timestamp() -> str:
    return datetime.now(timezone.utc).isoformat()


def read_file(path: Path) -> str | None:
    try:
        return path.read_text(encoding="utf-8")
    except FileNotFoundError:
        return None


def parse_changelog(text: str, commit_hash: str) -> list[dict]:
    items = []
    current_date = None
    for line in text.splitlines():
        m = re.match(r"^## (\d{4}-\d{2}-\d{2})", line)
        if m:
            current_date = m.group(1)
            continue
        if current_date:
            stripped = line.strip()
            if stripped.startswith("- "):
                title = stripped[2:]
                desc = title
                link = f"{FEED_LINK}#{current_date}"
                items.append(
                    {
                        "date": current_date,
                        "type": "changelog",
                        "title": title,
                        "description": desc,
                        "link": link,
                        "commit_hash": commit_hash,
                    }
                )
    return items


def parse_status(text: str, commit_hash: str) -> list[dict]:
    items = []
    if not text:
        return items

    date_match = re.search(r"Last updated:\s*(\d{1,2} \w+ \d{4})", text)
    date_str = None
    if date_match:
        try:
            dt = datetime.strptime(date_match.group(1), "%d %B %Y")
            date_str = dt.strftime("%Y-%m-%d")
        except ValueError:
            pass

    if not date_str:
        date_str = datetime.now(timezone.utc).strftime("%Y-%m-%d")

    summary_lines = []
    in_table = False
    for line in text.splitlines():
        if line.strip().startswith("|"):
            in_table = True
            continue
        if in_table and not line.strip().startswith("|"):
            in_table = False
        if not in_table and line.strip() and not line.strip().startswith("#"):
            summary_lines.append(line.strip())

    title = "STATUS.md updated"
    description = " ".join(summary_lines[:3]) or title

    items.append(
        {
            "date": date_str,
            "type": "status",
            "title": title,
            "description": description,
            "link": f"{FEED_LINK}blob/main/STATUS.md",
            "commit_hash": commit_hash,
        }
    )
    return items


def build_rss(items: list[dict]) -> str:
    lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        "<rss version=\"2.0\">",
        "<channel>",
        f"  <title>{escape_xml(FEED_TITLE)}</title>",
        f"  <link>{escape_xml(FEED_LINK)}</link>",
        f"  <description>{escape_xml(FEED_DESCRIPTION)}</description>",
        f"  <lastBuildDate>{get_now_rfc2822()}</lastBuildDate>",
    ]

    for item in sorted(items, key=lambda x: x["date"], reverse=True):
        pub_date = datetime.strptime(item["date"], "%Y-%m-%d").strftime(
            "%a, %d %b %Y 00:00:00 +0000"
        )
        lines.append("  <item>")
        lines.append(f"    <title>{escape_xml(item['title'])}</title>")
        lines.append(f"    <description>{escape_xml(item['description'])}</description>")
        lines.append(f"    <pubDate>{pub_date}</pubDate>")
        lines.append(f"    <link>{escape_xml(item['link'])}</link>")
        lines.append(
            f"    <guid isPermaLink=\"false\">{item['commit_hash']}-{item['date']}-{hashlib_like(item['title'])}</guid>"
        )
        lines.append("  </item>")

    lines.extend(["</channel>", "</rss>"])
    return "\n".join(lines)


def build_json_feed(items: list[dict]) -> dict:
    feed_items = []
    for item in sorted(items, key=lambda x: x["date"], reverse=True):
        feed_items.append(
            {
                "id": f"{item['commit_hash']}-{item['date']}-{hashlib_like(item['title'])}",
                "url": item["link"],
                "title": item["title"],
                "summary": item["description"],
                "date_published": datetime.strptime(item["date"], "%Y-%m-%d").strftime("%Y-%m-%dT00:00:00Z"),
                "_commit": item["commit_hash"],
                "_type": item["type"],
            }
        )

    return {
        "version": "https://jsonfeed.org/version/1.1",
        "title": FEED_TITLE,
        "home_page_url": FEED_LINK,
        "feed_url": f"{FEED_LINK}updates.json",
        "description": FEED_DESCRIPTION,
        "items": feed_items,
    }


def build_csv(items: list[dict]) -> str:
    buf = io.StringIO()
    writer = csv.DictWriter(
        buf, fieldnames=["date", "type", "title", "link"], lineterminator="\n"
    )
    writer.writeheader()
    for item in sorted(items, key=lambda x: x["date"], reverse=True):
        writer.writerow(
            {
                "date": item["date"],
                "type": item["type"],
                "title": item["title"],
                "link": item["link"],
            }
        )
    return buf.getvalue()


def escape_xml(text: str) -> str:
    return (
        text.replace(chr(38), chr(38) + "amp;")
        .replace(chr(60), chr(38) + "lt;")
        .replace(chr(62), chr(38) + "gt;")
        .replace(chr(34), chr(38) + "quot;")
        .replace("'", chr(38) + "apos;")
    )


def hashlib_like(text: str) -> str:
    """Deterministic short hash replacement without hashlib."""
    h = 0
    for ch in text:
        h = ((h << 5) - h) + ord(ch)
        h &= 0xFFFFFFFF
    return f"{h:08x}"


def atomic_write(path: Path, content: str) -> None:
    tmp_path = path.with_suffix(path.suffix + ".tmp")
    tmp_path.write_text(content, encoding="utf-8")
    tmp_path.replace(path)


def main() -> int:
    commit_hash = get_commit_hash()
    changelog_text = read_file(CHANGELOG_PATH) or ""
    status_text = read_file(STATUS_PATH) or ""

    items = parse_changelog(changelog_text, commit_hash)
    items.extend(parse_status(status_text, commit_hash))

    if not items:
        print("No items parsed from CHANGELOG.md or STATUS.md.", file=sys.stderr)
        return 0

    rss = build_rss(items)
    json_feed = build_json_feed(items)
    csv_data = build_csv(items)

    atomic_write(DOCS_DIR / "feed.xml", rss)
    atomic_write(DOCS_DIR / "updates.json", json.dumps(json_feed, indent=2) + "\n")
    atomic_write(DOCS_DIR / "updates.csv", csv_data)
    atomic_write(DOCS_DIR / "last-generated.txt", get_timestamp() + "\n")

    print(f"Generated {len(items)} items.")
    return 0


if __name__ == "__main__":
    sys.exit(main())