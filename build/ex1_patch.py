# File exchange 2026-12-02 (real Word for the web): an unlocked picture (Height and Width set separately) was written with
# graphicFrameLocks noChangeAspect="1", so Word showed "Lock aspect ratio" ticked. Now the lock is written only when the picture
# keeps its natural proportions (and was not stretched with Lock aspect ratio off).
s = rep(s, 'const gfx=`<wp:cNvGraphicFramePr><a:graphicFrameLocks xmlns:a="${XMLNS.a}" noChangeAspect="1"/></wp:cNvGraphicFramePr>',
           'const qaNw=c.naturalWidth||0,qaNh=c.naturalHeight||0;const qaLk=!(c.style&&c.style.objectFit==="fill")&&!(qaNw>0&&qaNh>0&&im.h>0&&Math.abs(im.w/im.h-qaNw/qaNh)>0.01*(qaNw/qaNh));const gfx=`<wp:cNvGraphicFramePr><a:graphicFrameLocks xmlns:a="${XMLNS.a}"${qaLk?\' noChangeAspect="1"\':""}/></wp:cNvGraphicFramePr>')
# File exchange 2026-12-02 (P0): a document saved here, edited in Word and saved here again got duplicate w:abstractNumId / w:numId
# (the new list definitions started at 9001 again next to the 9001, 9002 Word kept), and Word for the web then refused to edit it
# ("Sorry, this document can't be opened for editing"). New list ids now start above the highest id already in numbering.xml.
s = rep(s, 'const absDefs=[],numDefs=[];let absId=9000,numId=9000;',
           'const absDefs=[],numDefs=[];let absId=9000,numId=9000;if(numXml){for(const m of numXml.matchAll(/w:abstractNumId="(\\d+)"/g))absId=Math.max(absId,+m[1]);for(const m of numXml.matchAll(/<w:num\\b[^>]*?w:numId="(\\d+)"/g))numId=Math.max(numId,+m[1]);}')
