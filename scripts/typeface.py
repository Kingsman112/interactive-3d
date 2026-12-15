"""Build the local Manrope outline data for Three.js with fonttools and brotli."""
from fontTools.ttLib import TTFont
from fontTools.pens.basePen import BasePen
from fontTools.varLib.instancer import instantiateVariableFont
import json
from pathlib import Path
class Outline(BasePen):
    def push(self, op, *pts):
        self.commands.append(op+' '+' '.join(str(round(c)) for p in pts for c in p))
    def _moveTo(self,p): self.push('m',p)
    def _lineTo(self,p): self.push('l',p)
    def _qCurveToOne(self,p,end): self.push('q',end,p)
    def _curveToOne(self,a,b,end): self.push('b',end,a,b)
data=dict(glyphs={},familyName='Forma Outline',boundingBox=dict(yMax=1100,yMin=-350),underlineThickness=30)
for subset in ['latin','latin-ext','cyrillic','greek']:
    font=TTFont('node_modules/@fontsource-variable/manrope/files/manrope-'+subset+'-wght-normal.woff2')
    instantiateVariableFont(font,{'wght':800},inplace=True)
    gs=font.getGlyphSet()
    data['resolution']=font['head'].unitsPerEm
    for code,name in font.getBestCmap().items():
        if code>1327 or code<32: continue
        glyph=gs[name]
        pen=Outline(gs)
        pen.commands=[]
        glyph.draw(pen)
        data['glyphs'][chr(code)]=dict(ha=glyph.width+36,o=' '.join(pen.commands))
Path('src/outline.json').write_text(json.dumps(data,separators=(',',':')))
