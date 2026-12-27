"""Build src/data/telangana/hyderabad-city-bus.json from TGSRTC's GTFS file.
Usage: python3 scripts/telangana/citybus.py ~/data/tgsrtc-gtfs/tgsrtc-gtfs-2026-09.zip
Exact repeats of a trip (same route, stops and start) are counted once. A page covers the full run
between the two ends that most trips use; runs to a depot and shorter runs are listed apart."""
import zipfile,csv,io,collections,re,math,json,sys,os,statistics as st
z=zipfile.ZipFile(sys.argv[1]); rd=lambda n:csv.DictReader(io.TextIOWrapper(z.open(n),'utf-8-sig'))
S={r['stop_id']:r for r in rd('stops.txt')};R={r['route_id']:r for r in rd('routes.txt')};T={r['trip_id']:r for r in rd('trips.txt')}
trips=collections.defaultdict(list)
for r in rd('stop_times.txt'): trips[r['trip_id']].append((int(r['stop_sequence']),r['stop_id'],r['departure_time'],float(r['shape_dist_traveled'] or 0)))
SKIP={'299X','10K','90L'}  # mostly depot runs, or no single main run
N=30
ACR={'Bs':'Bus Station','Cbs':'CBS','Jbs':'JBS','Mgbs':'MGBS','Ecil':'ECIL','Lb':'LB','Kphb':'KPHB','Jntu':'JNTU','Rgia':'RGIA','Bhel':'BHEL','Nfc':'NFC','Nrr':'NRR','Bhel-Lingampally':'BHEL Lingampally','Esi':'ESI','Fci':'FCI','Iict':'IICT','Ngri':'NGRI','Ccmb':'CCMB','Hyd':'Hyderabad','Sr':'SR','Bhel,':'BHEL','Ngos':'NGOs','Iiit':'IIIT','Rtc':'RTC','Rto':'RTO','Hmt':'HMT','Hal':'HAL','Idpl':'IDPL','Ida':'IDA','Gpra':'GPRA','Tv':'TV','Dlf':'DLF','Icrisat':'ICRISAT','Bdl':'BDL','Drdo':'DRDO','Drdl':'DRDL','Vst':'VST','Psr':'PSR','Pjr':'PJR','Dmart':'D-Mart','Twd':'twd','Raod':'Road','Institue':'Institute','Isb':'ISB','Vbit':'VBIT','Cbit':'CBIT','Nmdc':'NMDC','Ags':'AGS','Ntr':'NTR','Kbr':'KBR','Ii':'II','Iv':'IV','Orr':'ORR','Ou':'OU','Nims':'NIMS','Apiic':'APIIC','Hcu':'HCU','Aoc':'AOC','Hps':'HPS','Rbi':'RBI','Bsnl':'BSNL','Ysr':'YSR','Nh':'NH','Cmr':'CMR','Tsiic':'TSIIC','Hitec':'HITEC','Pg':'PG','Sbi':'SBI'}
FIX={'Jubilee Bus Station':'JBS, Secunderabad','JBS':'JBS, Secunderabad','Bluesea Cafe':'Secunderabad (Blue Sea Cafe)','CBS':'CBS, Gowliguda','Patancheruvu Bus Station':'Patancheru Bus Station','Patancheruvu':'Patancheru','Uppal X Roads':'Uppal X Roads','Uppal X Road':'Uppal X Roads','Rathifile Bus Station':'Rathifile Bus Station, Secunderabad'}
# Two spellings of one place, or a typing slip in the file
FIX.update({'Ashok Nagar-Bhel':'Ashok Nagar BHEL','Chandrayan Gutta':'Chandrayangutta','Alugaddabavi':'Alugadda Bavi','Alugadda Bhavi':'Alugadda Bavi','Alkapuri X Roads':'Alkapuri X Road','Angadipeta':'Angadipet','Balaji Hospitalkompally':'Balaji Hospital Kompally','Borralagudem':'Borollagudem','Deepthisrinagar':'Deepthi Sri Nagar','Edullabad X Road':'Edulabad X Road','Gachibwoli Stadium':'Gachibowli Stadium','Gundapochampally':'Gundla Pochampally','Hemanagar':'Hema Nagar','Himayathnagar':'Himayat Nagar','Jublee Hills Check Post':'Jubilee Hills Check Post','Jublie Hills Check Post':'Jubilee Hills Check Post','Jubilee Hills Checkpost':'Jubilee Hills Check Post','Kamalanagar':'Kamala Nagar','Koti Bank Strret':'Koti Bank Street','Lal Bunglow':'Lal Bungalow','Lingampallyrly Station':'Lingampally Railway Station','Maitrivanam':'Maithrivanam','Medchal Checkpost':'Medchal Check Post','Milatry Dairy Farm':'Military Dairy Farm','Motinagar X Road':'Mothinagar X Road','Narayana Guda':'Narayanguda','P&T Colny':'P&T Colony','Panjaguta':'Punjagutta','Punjaguta Metro Station':'Punjagutta Metro Station','Paradise Metro Stn':'Paradise Metro Station','Pisalbanda':'Pisal Banda','Police Line':'Police Lines','Prashanth Ngr':'Prashanth Nagar','Raitu Bazar':'Raithu Bazar','Ramojifilm City':'Ramoji Film City','Safliguda':'Safilguda','Sharadha Nagar':'Sharada Nagar','Shopper Stop':'Shoppers Stop','Shyamlal Bangla':'Shyamlal','Sushma Talkies':'Sushma Theatre','Ushakiran Movies':'Usha Kiran Movies','Vasanth Ngr Bus Stop':'Vasanth Nagar','Vasanth Nagar Bus Stop':'Vasanth Nagar','Venkatagiri X Roads':'Venkatagiri','Vijaya Hosptl':'Vijaya Hospital','Vijaya Hosp':'Vijaya Hospital','Yousufguda Basti':'Yousufguda Basthi','Infosystwd Waverock':'Infosys','Kachiguda Kamelatwd MGBS':'Kachiguda Kamela','Kavadiguda Tws Secunderabad':'Kavadiguda','Palle Cheruvutwd Aramghar':'Palle Cheruvu','Satyanarayana Clny':'Satyanarayana Colony','Icici Junction':'ICICI Junction','Tcs Deccan Park':'TCS Deccan Park','Hcl X Road':'HCL X Road','Abids Gpo':'Abids GPO','Tkr Kaman':'TKR Kaman','Ymca Bus Stop':'YMCA','Dlrl':'DLRL','Cpri':'CPRI','Cto':'CTO','Bbw':'BBW','Tv9':'TV9','Tv9 Headoffice':'TV9 Head Office','Ntpc Annojiguda':'NTPC Annojiguda','Vnr College':'VNR College','Mla Colony':'MLA Colony','Bn Reddy':'BN Reddy','As Rao Nagar':'AS Rao Nagar','Rc Puram':'RC Puram','Rc Puram Bus Stop':'RC Puram','Sv Nagar':'SV Nagar','Rj College':'RJ College','Bjr College':'BJR College','Drk College':'DRK College','Rk Nagar':'RK Nagar','Cr Foundation':'CR Foundation','Lv Prasad':'LV Prasad Eye Hospital','Lv Prasad Eye Hospital':'LV Prasad Eye Hospital','Gvk Mall':'GVK Mall','G.V.K.':'GVK Mall','Pvr Mall':'PVR Mall','Ig Statue':'IG Statue','Cbcid Colony':'CBCID Colony','Ncl North':'NCL North','Madhapur Ps':'Madhapur Police Station','Old M L A Quarters':'Old MLA Quarters','Dr Br Ambedkar University':'Dr BR Ambedkar University','Uppal Bus Stand':'Uppal Bus Station','Kothaguda X Rd':'Kothaguda X Road','JNTU X Rd':'JNTU X Road','Allwyn X Rd':'Allwyn X Road','Jodimetla X Rd':'Jodimetla X Road','Nacharam X Rd':'Nacharam X Road','Sainikpuri X Rd':'Sainikpuri X Road','Jyothi Ngr BHEL':'Jyothi Nagar BHEL','Afzalganj Central Library':'Afzalgunj Central Library','Uppal X Road Junction':'Uppal X Roads','Kothagudem':'Kothagudem village','Koti Womens College':"Koti Women's College",'Neredmet Old Ps Bus Stop':'Neredmet Old Police Station','Falaknuma Rly Bridge':'Falaknuma Railway Bridge'})
def clean(n):
    n=re.sub(r'\s+',' ',n).strip(); n=re.split(r'\s+[Tt]wd\b',n)[0].strip()
    n=' '.join(ACR.get(w,w) for w in n.split(' ')); return FIX.get(n,n)
xy=lambda s:(float(S[s]['stop_lat']),float(S[s]['stop_lon']))
def far(a,b):
    a,b=xy(a),xy(b); return math.hypot((a[0]-b[0])*111.2,(a[1]-b[1])*106)
m=lambda t:(int(t[:2])*60+int(t[3:5]))+(1440 if int(t[:2])<2 or (int(t[:2])==2 and int(t[3:5])<30) else 0)
seen=set();D=collections.defaultdict(list)
for t,v in trips.items():
    v.sort();r=T[t];k=(r['route_id'],v[0][2],tuple(x[1] for x in v))
    if k in seen or len(v)<3: continue
    seen.add(k);D[R[r['route_id']]['route_short_name']].append(v)
out=[]
for no,V in sorted(D.items(),key=lambda x:-len(x[1])):
    if no in SKIP: continue
    if len(out)==N: break
    ends=collections.Counter((v[0][1],v[-1][1]) for v in V if v[-1][3]>8 and far(v[0][1],v[-1][1])>2 and 'Depot' not in S[v[0][1]]['stop_name']+S[v[-1][1]]['stop_name'])
    if not ends: print('skip',no); continue
    a,b=ends.most_common(1)[0][0]
    near=lambda x,y:far(x,y)<.8
    F=[v for v in V if near(v[0][1],a) and near(v[-1][1],b)];B=[v for v in V if near(v[0][1],b) and near(v[-1][1],a)]
    if len(B)<20: print('skip one way',no,len(F),len(B)); continue
    used={id(v) for v in F+B};dirs=[]
    for L in (F,B):
        pat=collections.Counter(tuple(x[1] for x in v) for v in L).most_common(1)[0][0]
        ref=next(v for v in L if tuple(x[1] for x in v)==pat)
        off=[st.median(m(v[i][2])-m(v[0][2]) for v in L if tuple(x[1] for x in v)==pat) for i in range(len(pat))]
        stops=[]
        for s,o in zip(pat,off):
            n=clean(S[s]['stop_name'])
            if n not in [x[0] for x in stops]: stops.append([n,int(o)])
        dep=sorted(m(v[0][2]) for v in L); dur=[m(v[-1][2])-m(v[0][2]) for v in L]
        dirs.append({'from':stops[0][0],'to':stops[-1][0],'n':len(L),'dep':dep,'min':int(st.median(dur)),'km':round(st.median(v[-1][3] for v in L),1),'stops':stops,'a':xy(pat[0]),'b':xy(pat[-1])})
    o=collections.defaultdict(list)
    for v in V:
        if id(v) in used or v[-1][3]<3: continue
        p,q=clean(S[v[0][1]]['stop_name']),clean(S[v[-1][1]]['stop_name'])
        if p!=q and 'Depot' not in p+q: o[(p,q)].append(m(v[0][2]))
    other=[[p,q,len(l),min(l),max(l)] for (p,q),l in sorted(o.items(),key=lambda x:-len(x[1])) if len(l)>=4][:6]
    out.append({'no':no,'slug':re.sub(r'[^a-z0-9]+','-',no.lower()),'dirs':dirs,'other':other,'all':len(V)})
    print(no,len(V),[(d['from'],d['to'],d['n'],d['min'],d['km'],len(d['stops'])) for d in dirs],len(other))
json.dump(out,open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../src/data/telangana/hyderabad-city-bus.json'),'w'),separators=(',',':'))
print(sorted({s[0] for r in out for d in r['dirs'] for s in d['stops']}))
