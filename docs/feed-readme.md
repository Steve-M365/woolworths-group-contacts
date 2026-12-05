# Feed subscription

This repo publishes machine-readable updates whenever `CHANGELOG.md` or `STATUS.md` changes.

| Format | URL | Use case |
|---|---|---|
| RSS 2.0 | `https://steve-m365.github.io/woolworths-group-contacts/feed.xml` | RSS readers, IFTTT, Zapier |
| JSON Feed 1.1 | `https://steve-m365.github.io/woolworths-group-contacts/updates.json` | Webhooks, scripts, Discord/Slack |
| CSV | `https://steve-m365.github.io/woolworths-group-contacts/updates.csv` | Spreadsheets, reporting |

## Subscribe via RSS reader

Paste the RSS URL into your reader of choice. Examples:

- [Feedly](https://feedly.com)
- [NetNewsWire](https://ranchero.com/netnewswire/)
- [Inoreader](https://www.inoreader.com)

```
https://steve-m365.github.io/woolworths-group-contacts/feed.xml
```

## JSON feed for webhooks

JSON Feed 1.1 is ideal for programmatic pipelines.

### Discord webhook example

```bash
curl -X POST \
  -H 'Content-Type: application/json' \
  -d '{
    "content": "New repo update:",
    "embeds": [{
      "title": "New update",
      "url": "https://steve-m365.github.io/woolworths-group-contacts/updates.json",
      "description": "Check the JSON feed for latest items."
    }]
  }' \
  https://discord.com/api/webhooks/YOUR_WEBHOOK_URL
```

### Slack incoming webhook example

```bash
curl -X POST \
  -H 'Content-Type: application/json' \
  -d '{
    "text": "New repo update: <https://steve-m365.github.io/woolworths-group-contacts/updates.json|JSON feed>"
  }' \
  https://hooks.slack.com/services/YOUR/SLACK/WEBHOOK
```

## Example curl commands

```bash
# Fetch RSS
curl -sL https://steve-m365.github.io/woolworths-group-contacts/feed.xml | xmllint --format -

# Fetch JSON feed and show latest item
curl -sL https://steve-m365.github.io/woolworths-group-contacts/updates.json \
  | python3 -c "import sys,json; d=json.load(sys.stdin); print(json.dumps(d['items'][0], indent=2))"

# Fetch CSV
curl -sL https://steve-m365.github.io/woolworths-group-contacts/updates.csv
```

## Notes

- Feeds are regenerated automatically on every push to `main`, daily at 06:00 UTC, and on manual workflow dispatch.
- The `docs/last-generated.txt` file contains the last generation timestamp.
