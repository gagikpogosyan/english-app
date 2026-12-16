import zlib, struct, math, sys
def png(n, path):
    rows = []
    for y in range(n):
        r = bytearray([0])
        for x in range(n):
            t = (x + y) / (2 * n)
            R, G, B = int(108 - 40 * t), int(140 - 60 * t), int(255 - 40 * t)
            # white rounded "speech bubble" circle
            d = math.hypot(x - n * .5, y - n * .46)
            if d < n * .28:
                R, G, B = 255, 255, 255
            # tail
            if n*.36 < x < n*.5 and n*.66 < y < n*.80 and (y - n*.66) > (n*.5 - x) * 0.0 and (x - n*.36) < (n*.80 - y) * 0.9:
                R, G, B = 255, 255, 255
            # letter E in accent colour
            ex0, ex1, ey0, ey1 = n*.40, n*.60, n*.34, n*.58
            w = n * .04
            if ex0 <= x <= ex1 and ey0 <= y <= ey1 and (x < ex0 + w or abs(y - ey0) < w or abs(y - (ey0 + ey1) / 2) < w * .8 or abs(y - ey1) < w):
                R, G, B = 76, 104, 235
            r += bytes((R, G, B))
        rows.append(bytes(r))
    raw = b''.join(rows)
    def ch(t, d):
        c = struct.pack('>I', len(d)) + t + d
        return c + struct.pack('>I', zlib.crc32(t + d) & 0xffffffff)
    open(path, 'wb').write(b'\x89PNG\r\n\x1a\n' + ch(b'IHDR', struct.pack('>IIBBBBB', n, n, 8, 2, 0, 0, 0)) + ch(b'IDAT', zlib.compress(raw, 9)) + ch(b'IEND', b''))
png(180, sys.argv[1] + '/icon-180.png')
png(512, sys.argv[1] + '/icon-512.png')
