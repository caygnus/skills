#!/usr/bin/env python3
"""WCAG 2.2 contrast ratio. Usage: contrast.py FG BG [FG BG ...]  (hex, with or without #)"""
import sys

def lum(h):
    h = h.lstrip('#')
    c = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    c = [x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c]
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]

def ratio(a, b):
    x, y = sorted([lum(a), lum(b)], reverse=True)
    return (x + 0.05) / (y + 0.05)

def grade(r):
    return "AAA" if r >= 7 else "AA" if r >= 4.5 else "AA large / UI" if r >= 3 else "fail"

assert abs(ratio("#000000", "#FFFFFF") - 21) < 0.01 and abs(ratio("#777777", "#FFFFFF") - 4.48) < 0.01

if __name__ == "__main__":
    a = sys.argv[1:]
    if not a or len(a) % 2:
        sys.exit(__doc__)
    for fg, bg in zip(a[::2], a[1::2]):
        r = ratio(fg, bg)
        print(f"| #{fg.lstrip('#').upper()} on #{bg.lstrip('#').upper()} | {r:.2f}:1 | {grade(r)} |")
