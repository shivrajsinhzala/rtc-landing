import json,glob,os,re,collections,statistics as st
# Usage: python3 scripts/telangana/build.py   (update the dates in the header text and the two date filters below)
HERE=os.path.dirname(os.path.abspath(__file__))
D=HERE+'/raw/'
NAME={'WARANGAL_HANUMAKONDA':'Warangal','GODAVARIKHANI':'Ramagundam'}
city=lambda s:NAME.get(s,s.capitalize())
# main boarding stands only, in the portal's spelling -> plain name
STAND={'Hyderabad':[(r'^MGBS','MGBS'),(r'^JBS|^JUBILEE','JBS, Secunderabad'),(r'^UPPAL (BS|X)','Uppal'),(r'^KPHB','KPHB, Kukatpally'),(r'^L\.? ?B\.? ?NAGAR','LB Nagar'),(r'^MIYAPUR','Miyapur'),(r'^BHEL','BHEL'),(r'^DILSUKH','Dilsukhnagar'),(r'^ARAMGH','Aramghar'),(r'^AMEERPET','Ameerpet'),(r'^LAKDI','Lakdikapul'),(r'^CBS$','CBS, Gowliguda')],
 'Warangal':[(r'^HANUMAKONDA|^HANAMKONDA','Hanamkonda Bus Station'),(r'^WARANGAL (BS|BUS)','Warangal Bus Station'),(r'^KAZIPET','Kazipet')]}
def stand(c,s):
    for rx,n in STAND.get(c,[]):
        if re.search(rx,s): return n
    if c not in STAND and re.search(r'\b(BS|BUS STATION|BUS STAND|NBS|OBS)\b|BUS ?ST',s): return re.sub(r'\bBs\b','Bus Station',s.title())
    return None
mins=lambda t:int(t[:2])*60+int(t[3:])
pairs={};unk=collections.Counter()
for f in sorted(glob.glob(D+'*__*.json')):
    a,b=os.path.basename(f)[:-5].split('__');A,B=city(a),city(b);d=json.load(open(f))
    R=list({r['res_id']:r for r in d['res']}.values())
    R=[r for r in R if not r['is_tourism_package_service'] and r['dept_date_word'].startswith('Wed, 30')]
    if not R: pairs[A+'>'+B]={'n':0};continue
    cl=collections.defaultdict(list)
    for r in R: cl[r['coach_name']].append([x for x in r['fare_amt'] if x])
    classes=sorted([[k,len(v),min((min(x) for x in v if x),default=None),max((max(x) for x in v if x),default=None)] for k,v in cl.items()],key=lambda c:-c[1])
    T=sorted(r['dept_date_num'] for r in R);du=sorted(mins(r['dept_duration']) for r in R)
    hours=[0]*24
    for t in T: hours[int(t[:2])]+=1
    p={'n':len(R),'classes':classes,'boards':[],'drops':[],'between':[],'road':'','hours':hours,'first':T[0],'last':T[-1],'min':[du[0],int(st.median(du)),du[-1]]}
    B1=collections.defaultdict(list);D1=collections.Counter()
    for r in R:
        i=str(r['res_id']);seen={}
        for s in d['board'].get(i,[]):
            n=stand(A,s[0])
            if n is None: unk[(A,s[0])]+=1; continue
            if s[2] and s[2]!='30/12/2026': continue
            seen[n]=min(seen.get(n,'99'),s[1])
        for n,t in seen.items(): B1[n].append((t,r))
        ends=[(stand(B,s[0]) or None) for s in sorted(d['drop'].get(i,[]),key=lambda s:(s[2][::-1] if 0 else s[2].split('/')[::-1],s[1]))]
        ends=[e for e in ends if e]
        if ends: D1[ends[-1]]+=1
    for n,l in B1.items():
        fa=lambda ac:min((min(r['fare_amt']) for t,r in l if r['fare_amt'] and (not r['coach_name'].endswith('Non-AC'))==ac),default=None)
        ts=sorted(t for t,_ in l);p['boards'].append([n,len(l),ts[0],ts[-1],fa(False),fa(True),''])
    p['boards'].sort(key=lambda b:-b[1]);p['boards']=p['boards'][:6]
    p['drops']=[list(x) for x in D1.most_common(4)]
    if len(R)<=80: p['times']={'ord':sorted(r['dept_date_num'] for r in R if r['coach_name'].endswith('Non-AC')),'ac':sorted(r['dept_date_num'] for r in R if not r['coach_name'].endswith('Non-AC'))}
    pairs[A+'>'+B]=p
if __name__=='__main__':
    H='''/**
 * Snapshot of TGSRTC's official booking portal, https://www.tgsrtcbus.in
 *
 * Read on 28 December 2026 for travel on Wednesday 30 December 2026, by searching each pair on the
 * public search. Key: from > to. A pair with n = 0 was searched and returned no bus. Counts cover
 * only buses that can be booked there: Palle Velugu and other local buses are not on it.
 *
 * classes are [type, buses, lowest fare, highest fare]. boards are [stand, buses calling there, first,
 * last, lowest non-AC fare, lowest AC fare, ''] with the time at that stand; one bus can call at
 * several. drops are [stand, buses whose last stop in the city it is]. first, last, hours and times use
 * the bus's first stop in the city. min is [lowest, median, highest] minutes. The portal gives no km.
 */
export const PORTAL = {
  checked: '28 December 2026',
  travelDay: 'Wednesday 30 December 2026',
  pairs: {
'''
    out=H+''.join('    %s: %s,\n'%(json.dumps(k),json.dumps(v,separators=(',',':'))) for k,v in pairs.items())+'  },\n};\n'
    open(HERE+'/../../src/data/telangana/portal.data.mjs','w').write(out)
    for k,v in pairs.items(): print(k,v['n'],v.get('first'),v.get('last'),v.get('min'),v.get('boards'),v.get('drops'),[(c[0],c[1],c[2],c[3]) for c in v.get('classes',[])] if v['n'] and v['boards'] else '')
    print(unk.most_common(60))
