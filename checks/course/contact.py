from pathlib import Path
from PIL import Image, ImageDraw
base=Path(__file__).resolve().parent
lessons='loop link series parallel charge meters ohm network heat led wire cell divider plates rc gen xfmr sensor rect low rlc bridge amp mos adc logic modes return stray project'.split()
items=[*lessons]+[x+'-symbol' for x in lessons[:10]]
for i in range(0,len(items),8):
 sheet=Image.new('RGB',(964,1192),'#eef4fe')
 for j,k in enumerate(items[i:i+8]):
  im=Image.open(base/f'1366-{k}.png')
  x,y=j%2*482,j//2*298
  crop=im.crop((90,210,785,620))
  crop.thumbnail((480,280))
  sheet.paste(crop,(x,y+17))
  ImageDraw.Draw(sheet).text((x+24,y+1),k,'#105793')
 sheet.save(base/f'board-{i}.png')


