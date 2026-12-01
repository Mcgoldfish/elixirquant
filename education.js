export const releases = [
  {
    "id": "education-2026-11-06",
    "date": "2026-11-06",
    "symbol": "MSFT",
    "definition": {
      "schema": "elixir-quant-strategy",
      "version": 1,
      "name": "MSFT · 50-session price trend",
      "description": "Buy above the 50-session SMA; sell at or below it.",
      "entry": {
        "match": "all",
        "rules": [
          {
            "left": {
              "type": "close"
            },
            "operator": "gt",
            "right": {
              "type": "sma",
              "period": 50
            }
          }
        ]
      },
      "exit": {
        "match": "all",
        "rules": [
          {
            "left": {
              "type": "close"
            },
            "operator": "lte",
            "right": {
              "type": "sma",
              "period": 50
            }
          }
        ]
      }
    }
  },
  {
    "id": "education-2026-12-01",
    "date": "2026-12-01",
    "symbol": "AAPL",
    "definition": {
      "schema": "elixir-quant-strategy",
      "version": 1,
      "name": "AAPL · 20-session positive momentum",
      "description": "Buy when the 20-session price change is positive; sell when it is zero or negative.",
      "entry": {
        "match": "all",
        "rules": [
          {
            "left": {
              "type": "momentum",
              "period": 20
            },
            "operator": "gt",
            "right": {
              "type": "number",
              "value": 0
            }
          }
        ]
      },
      "exit": {
        "match": "all",
        "rules": [
          {
            "left": {
              "type": "momentum",
              "period": 20
            },
            "operator": "lte",
            "right": {
              "type": "number",
              "value": 0
            }
          }
        ]
      }
    }
  }
];
