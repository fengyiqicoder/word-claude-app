# Independent QA r4 (2026-12-02, after the ribbon rework): fixes found by qa-word-r4.
# 1) File › Export: Web Page (.html) and Plain Text (.txt) had no visible path since the layer-4 File menu (they were in Version 8's File menu);
#    they go back at the end of Export, where Word's ODT row was (ODT stays deleted by owner decision).
s = rep(s, '{t:"Download as Markdown",fn:()=>exportAs("md")}]},',
           '{t:"Download as Markdown",fn:()=>exportAs("md")},{t:"Download as Web Page (.html)",fn:()=>exportAs("html")},{t:"Download as Plain Text (.txt)",fn:()=>exportAs("txt")}]},')
# 2) .docx open -> save of a file this app wrote: our own list definitions (abstractNum / num ids 9001+) were kept from the package AND written again
#    with the same ids, so every round trip duplicated w:abstractNumId / w:numId (invalid numbering part, growing each save).
#    Our own definitions are dropped from the package first; new ids start above whatever the package still uses.
s = rep(s, 'let numXml=await read("word/numbering.xml");const numIsNew=!numXml;\n  const absDefs=[],numDefs=[];let absId=9000,numId=9000;',
           'let numXml=await read("word/numbering.xml");const numIsNew=!numXml;\n  const absDefs=[],numDefs=[];let absId=9000,numId=9000;\n'
           '  if(numXml){numXml=numXml.replace(/<w:abstractNum\\b[^>]*w:abstractNumId="9\\d{3}"[\\s\\S]*?<\\/w:abstractNum>/g,"").replace(/<w:num\\b[^>]*w:numId="9\\d{3}"[\\s\\S]*?<\\/w:num>/g,"");'
           'for(const m of numXml.matchAll(/w:abstractNumId="(\\d+)"/g))absId=Math.max(absId,+m[1]);for(const m of numXml.matchAll(/<w:num\\b[^>]*w:numId="(\\d+)"/g))numId=Math.max(numId,+m[1]);}')
# 3) the hidden _TocAde bookmarks this app writes for the table of contents came back in as anchors and were written again next to the fresh
#    ones: one more duplicate bookmark name per round trip. Our own TOC anchors are not re-exported (fresh ones are always written).
s = rep(s, 'if(t==="A"&&c.id&&!c.getAttribute("href")){const bid=++revN+20000;',
           'if(t==="A"&&c.id&&!c.getAttribute("href")&&/^_TocAde\\d+$/.test(c.id)){if(!c.childNodes.length)continue;}\n      else if(t==="A"&&c.id&&!c.getAttribute("href")){const bid=++revN+20000;')
# 4) the same round trip also kept this app's previous hyperlink and picture relationships (rIdAde…) next to the new ones:
#    two unused relationships more per save. The document part is always rewritten, so our old ones are dropped first.
s = rep(s, '  const newRels=[];let relN=0;for(const m of relsXml.matchAll(/Id="rIdAde(\\d+)"/g))',
           '  relsXml=relsXml.replace(/<Relationship\\b(?=[^>]*Id="rIdAde\\d+")(?=[^>]*\\/relationships\\/(?:hyperlink|image)")[^>]*\\/>/g,"");\n  const newRels=[];let relN=0;for(const m of relsXml.matchAll(/Id="rIdAde(\\d+)"/g))')
