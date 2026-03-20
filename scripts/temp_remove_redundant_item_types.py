from pathlib import Path
import re


REDUNDANT_TYPES_BY_CATEGORY = {
    "Consumable": {"Consume"},
    "Gesture": {"GestureItem"},
    "Material": {"GenericMaterial", "Material"},
    "Music": {"Music"},
    "Phantom": {"PhantomItem", "PhantomItem_Empty"},
    "Read": {"Read"},
}

PATTERN = re.compile(
    r"(?P<indent>[ \t]*)category: (?P<category>'[^']+'|\"[^\"]+\"),\r?\n"
    r"(?P=indent)type: (?P<type>'[^']+'|\"[^\"]+\"),\r?\n"
)


def unquote(value: str) -> str:
    return value[1:-1]


updated = 0
for path in Path("data/items").glob("*.ts"):
    text = path.read_text(encoding="utf-8")

    def replacer(match: re.Match[str]) -> str:
        nonlocal_updated = False
        category = unquote(match.group("category"))
        item_type = unquote(match.group("type"))
        redundant = REDUNDANT_TYPES_BY_CATEGORY.get(category, set())
        if item_type in redundant:
            return f"{match.group('indent')}category: {match.group('category')},\n"
        return match.group(0)

    rewritten, count = PATTERN.subn(replacer, text)
    if rewritten != text:
        updated += 1
        path.write_text(rewritten, encoding="utf-8")

print(f"updated files: {updated}")
