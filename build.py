"""Đóng gói bản đồ: ghép src/ thành index.html (trang web chính, GitHub Pages).

Chạy từ thư mục gốc của kho:  python3 build.py
Tuỳ chọn: python3 build.py --test  -> tạo thêm test.html có nhúng sẵn Leaflet
(dùng để chạy thử offline bằng Playwright; cần cài: npm pack leaflet@1.9.4 rồi giải nén vào .leaflet/).
"""
import json, os, shutil, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
S = lambda *p: os.path.join(ROOT, 'src', *p)
R = lambda *p: os.path.join(ROOT, *p)
rd = lambda p: open(p, encoding='utf-8').read()

tpl = rd(S('tpl5.html'))
ref = rd(S('refdata.js'))
ref = ref[:ref.rfind('const RINGS')]
i = ref.find('const DEST=['); j = ref.find('];', i) + 2
ref = ref[:i] + ref[j:]
d = json.load(open(S('data2.json'), encoding='utf-8'))
d['pois'] = json.load(open(S('pois.json'), encoding='utf-8'))
d['venues'] = json.load(open(S('venues.json'), encoding='utf-8'))
sv = rd(S('survey.json')).strip()

out = (tpl.replace('/*REF*/', ref)
          .replace('/*DATA*/', json.dumps(d, ensure_ascii=False, separators=(',', ':')))
          .replace('/*SURVEY*/', sv)
          .replace('/*TRIP*/', rd(S('trip.js'))))
open(R('index.html'), 'w', encoding='utf-8').write(out)
open(R('survey.json'), 'w', encoding='utf-8').write(sv + '\n')
shutil.copy(S('venues.json'), R('venues.json'))
print('Đã tạo index.html', round(len(out) / 1024), 'KB')

if '--test' in sys.argv:
    L = R('.leaflet', 'package', 'dist')
    js, css = rd(os.path.join(L, 'leaflet.js')), rd(os.path.join(L, 'leaflet.css'))
    t = (out.replace('<script src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js"></script>', '<script>' + js + '</script>')
            .replace('<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css">', '<style>' + css + '</style>'))
    open(R('test.html'), 'w', encoding='utf-8').write(t)
    print('Đã tạo test.html')
