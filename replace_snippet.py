import os
import re
from pathlib import Path

# Flexible regex matching the anchor and logo image even if blank lines/spaces vary slightly
BLOCK_PATTERN = re.compile(
    r'(<a\s+href=")([^"]*)("\s+data-animation-role="header-element">\s*'
    r'<img\s+src="/assets/images/337-kiori_logo\.png"[^>]*>\s*'
    r'</a>)',
    re.DOTALL,
)

NEW_HREF = "art.html"

TEXT_EXTS = {
    ".html", ".htm", ".php", ".js", ".jsx", ".ts", ".tsx",
    ".vue", ".svelte", ".css", ".scss", ".json", ".xml",
    ".md", ".txt", ".liquid", ".ejs", ".hbs", ".twig"
}

SKIP_DIRS = {".git", "node_modules", ".venv", "venv", "__pycache__", "dist", "build"}


def process_folder(root_dir: str, dry_run: bool = True):
    root = Path(root_dir)
    updated_files = []

    for dirpath, dirnames, filenames in os.walk(root):
        dirnames[:] = [d for d in dirnames if d not in SKIP_DIRS]

        for fname in filenames:
            fpath = Path(dirpath) / fname
            if fpath.suffix.lower() not in TEXT_EXTS:
                continue

            try:
                content = fpath.read_text(encoding="utf-8")
            except (OSError, UnicodeDecodeError):
                continue

            def _replacer(match: re.Match) -> str:
                prefix, old_href, suffix = match.group(1), match.group(2), match.group(3)
                if old_href == NEW_HREF:
                    return match.group(0)
                return f"{prefix}{NEW_HREF}{suffix}"

            new_content, count = BLOCK_PATTERN.subn(_replacer, content)

            if count > 0 and new_content != content:
                updated_files.append((str(fpath), count))
                if not dry_run:
                    fpath.write_text(new_content, encoding="utf-8")

    return updated_files


if __name__ == "__main__":
    folder_to_update = "."  # Change to "/path/to/your/folder" if needed

    # Step 1: Preview what will change without modifying files
    preview = process_folder(folder_to_update, dry_run=True)
    if not preview:
        print("No matching blocks needing update were found.")
    else:
        print("Dry run — files that will be updated:")
        for path, count in preview:
            print(f" - {path} ({count} occurrence(s))")

        confirm = input("\nApply these changes now? (y/N): ").strip().lower()
        if confirm == "y":
            applied = process_folder(folder_to_update, dry_run=False)
            print(f"\nUpdated {len(applied)} file(s).")
        else:
            print("Cancelled. No files were modified.")