import json,urllib.request,time,os,sys
# Usage: python3 scripts/telangana/pull.py   (set DAY to a weekday about 2 days ahead; empties nothing, so delete raw/ first)
D=os.path.dirname(os.path.abspath(__file__))+'/'
os.makedirs(D+'raw',exist_ok=True)
ids=json.load(open(D+'ids.json')); P={(x['origin']['name'],x['destination']['name']) for x in json.load(open(D+'pairs.json'))}
T=['HYDERABAD','WARANGAL_HANUMAKONDA','NIZAMABAD','KARIMNAGAR','KHAMMAM','NALGONDA','MAHABUBNAGAR','ADILABAD','GODAVARIKHANI','SURYAPET','MANCHERIAL','SIDDIPET','MIRYALAGUDA']
OUT=['VIJAYAWADA','BENGALURU','TIRUPATI','VISAKHAPATNAM','SRISAILAM','GUNTUR','KURNOOL','SHIRDI']
want=[('HYDERABAD',c) for c in T[1:]+OUT+['BHADRACHALAM','JAGTIAL','KAMAREDDY','KOTHAGUDEM','YADAGIRIGUTTA','NIRMAL']]
want+=[(c,'HYDERABAD') for c in T[1:]]
want+=[('WARANGAL_HANUMAKONDA','KARIMNAGAR'),('WARANGAL_HANUMAKONDA','KHAMMAM'),('KARIMNAGAR','NIZAMABAD')]
main=set(want)
want+=[(a,b) for a in T[1:] for b in T[1:]+['VIJAYAWADA','BENGALURU','TIRUPATI','SHIRDI','BHADRACHALAM'] if a!=b and (a,b) not in main]
want=[w for w in want if w in P or w in main]
DAY='2026-12-30'
def post(q):
    b=json.dumps(q).encode()
    r=urllib.request.Request('https://www.tgsrtcbus.in/api/cms_booking_engine.json',b,{'Content-Type':'application/json','User-Agent':'Mozilla/5.0'})
    try: s=urllib.request.urlopen(r,timeout=60).read().decode()
    except urllib.error.HTTPError as e:
        print('HTTP',e.code,q.get('from'),q.get('to'),flush=True)
        if e.code in(403,429): sys.exit('blocked, stopping')
        time.sleep(10); return None
    time.sleep(2.5); return json.loads(s)
print(len(want),'pairs',[w for w in main if w not in P],flush=True)
for a,b in want:
    f=D+'raw/%s__%s.json'%(a,b)
    if os.path.exists(f): continue
    base={"from":ids[a],"to":ids[b],"depart":DAY,"triptype":"oneway"}
    res=[];board={};drop={};n=None;pg=1;ok=True
    while pg<15:
        d=post({**base,"query":"q2","current_page":pg,"per_page":20})
        if not isinstance(d,dict): ok=False; break
        r=d.get('reservations') or []; n=n or d.get('reservations_count') or 0; res+=r
        if (a,b) in main and r:
            x=post({**base,"query":"q30","res_ids":[i['res_id'] for i in r]}) or {}
            
            for k,v in (x.get('reservations_response') or {}).items():
                board[k]=[[s[0].strip(),s[3],s[4],s[6]] for s in v.get('boarding_stages') or []]
                dk=next((z for z in v if 'drop' in z),None); drop[k]=[[s[0].strip(),s[3],s[4]] for s in v.get(dk) or []]
        if pg*20>=n: break
        pg+=1
    if not ok: print('FAIL',a,b,flush=True); continue
    json.dump({'n':n,'res':res,'board':board,'drop':drop},open(f,'w')); print(a,b,n,len(res),flush=True)
print('DONE')
