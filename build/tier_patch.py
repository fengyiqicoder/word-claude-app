# Every Claude call uses the default model tier (2026-12-03): the quick tier is no longer used anywhere.
s = rep(s, ',tier:"quick"}', ',tier:"default"}', 0)
s = rep(s, ',tier:"quick",md:true}', ',tier:"default",md:true}')
s = rep(s, 'Output only the title: ${cur.title}`,{modelTier:"quick"})', 'Output only the title: ${cur.title}`,{modelTier:"default"})')
if '"quick"' in s: sys.exit("tier_patch: quick tier still present")
