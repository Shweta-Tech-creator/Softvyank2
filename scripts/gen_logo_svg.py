import re

with open('/Users/swetapopatkadam/Downloads/9Ucu401.svg', 'r') as f:
    raw = f.read()

paths = re.findall(r'<path d="([^"]+)"', raw)

arc_paths = []
text_paths = []

for p in paths:
    m = re.search(r'M(\d+)\s+(\d+)', p)
    if m:
        py = int(m.group(2))
        if py >= 2877:
            arc_paths.append(p)
        else:
            text_paths.append(p)

# The transform is translate(0,517) scale(0.1,-0.1)
# So rendered coords: rx = px*0.1,  ry = 517 - py*0.1
# Logo content sits at approximately:
#   x: 130..476   y: 183..281
# Tight viewBox = "125 180 360 105" (adds small padding)

VIEWBOX = "125 180 360 105"

def make_svg(groups, out_path, viewbox=VIEWBOX):
    """groups = list of (fill_color, [path_d_strings])"""
    lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{viewbox}" preserveAspectRatio="xMidYMid meet">',
        '  <g transform="translate(0,517) scale(0.1,-0.1)" stroke="none">',
    ]
    for color, paths_list in groups:
        lines.append(f'    <g fill="{color}">')
        for p in paths_list:
            lines.append(f'      <path d="{p}"/>')
        lines.append('    </g>')
    lines.append('  </g>')
    lines.append('</svg>')
    with open(out_path, 'w') as f:
        f.write('\n'.join(lines))
    print(f'Written: {out_path}')

base = '/Users/swetapopatkadam/Downloads/Softvyank-main/public'

# 1. Full color logo (orange arcs + grey text)
make_svg([('#FF7625', arc_paths), ('#3A3A3A', text_paths)],
         f'{base}/softvyank-logo.svg')

# 2. White variant for dark navbar (orange arcs + white text)
make_svg([('#FF7625', arc_paths), ('#FFFFFF', text_paths)],
         f'{base}/softvyank-logo-white.svg')

# 3. Arcs-only SVG (for animation step 1)
make_svg([('#FF7625', arc_paths)],
         f'{base}/softvyank-logo-arc.svg')

# 4. Text-only SVG (for animation step 2)
make_svg([('#3A3A3A', text_paths)],
         f'{base}/softvyank-logo-text.svg')

print('All SVGs generated with tight viewBox:', VIEWBOX)
