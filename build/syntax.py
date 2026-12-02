import re,subprocess,sys,os
src=open(sys.argv[1],encoding="utf-8").read()
out=os.path.dirname(os.path.abspath(__file__))+"/build/_chk"
os.makedirs(out,exist_ok=True)
n=0
BAD=[]
for m in re.finditer(r"<script(?![^>]*\bsrc=)(?![^>]*application/json)[^>]*>(.*?)</script>",src,re.S):
    n+=1;p=f"{out}/s{n}.js";open(p,"w",encoding="utf-8").write(m.group(1))
    r=subprocess.run(["node","--check",p],capture_output=True,text=True)
    print(n,len(m.group(1)),"OK" if r.returncode==0 else r.stderr[:600])
    if r.returncode!=0: BAD.append(n)
bad=0
for m in re.finditer(r"<script(?![^>]*\bsrc=)(?![^>]*application/json)[^>]*>(.*?)</script>",src,re.S):
    pass

if BAD: sys.exit("SYNTAX ERRORS in scripts %s" % BAD)
