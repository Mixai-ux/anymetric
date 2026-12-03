#!/usr/bin/env python3
"""One-pass patcher: insert Services drawer-item after the Home item in all HTML files."""

import os
import re

BASE = r"C:\projects\anymetric"

# (home_anchor, services_href, services_label)
LOCALES = {
    "en": ('href="/"',         "/#services",     "Services"),
    "de": ('href="/de/"',      "/de/#services",  "Leistungen"),
    "ru": ('href="/ru/"',      "/ru/#services",  "Услуги"),  # Услуги
}

def detect_locale(filepath):
    parts = filepath.replace("\\", "/").split("/")
    for part in parts:
        if part == "de":
            return "de"
        if part == "ru":
            return "ru"
    return "en"

def patch_file(filepath):
    with open(filepath, encoding="utf-8") as f:
        content = f.read()

    locale = detect_locale(filepath)
    home_anchor, svc_href, svc_label = LOCALES[locale]

    # Build the exact Home drawer-item pattern (any leading whitespace)
    home_pattern = r'(<a class="drawer-item" ' + re.escape(home_anchor) + r'>(?:Home|Startseite|Главная)</a>)'

    insertion = f'<a class="drawer-item" href="{svc_href}">{svc_label}</a>'

    # Skip if already patched (check specifically for drawer-item, not footer links)
    if f'class="drawer-item" href="{svc_href}"' in content:
        print(f"  SKIP (already patched): {filepath}")
        return False

    def replacer(m):
        home_tag = m.group(1)
        # Preserve indentation: find leading whitespace on this line
        start = m.start()
        line_start = content.rfind("\n", 0, start) + 1
        indent = ""
        for ch in content[line_start:start]:
            if ch in (" ", "\t"):
                indent += ch
            else:
                break
        return f"{home_tag}\n{indent}{insertion}"

    new_content, n = re.subn(home_pattern, replacer, content)

    if n == 0:
        print(f"  WARN (no match): {filepath}")
        return False

    with open(filepath, "w", encoding="utf-8") as f:
        f.write(new_content)

    print(f"  PATCHED ({locale}): {filepath}")
    return True

patched = 0
skipped = 0
warned = 0

for root, dirs, files in os.walk(BASE):
    # Skip non-site directories
    dirs[:] = [d for d in dirs if d not in ("functions", ".git", "__pycache__")]
    for fname in files:
        if not fname.endswith(".html"):
            continue
        fp = os.path.join(root, fname)
        result = patch_file(fp)
        if result is True:
            patched += 1
        elif result is False:
            # distinguish skip vs warn by checking output (already printed)
            pass

print(f"\nDone. Files patched: check output above.")
