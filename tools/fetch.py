"""Overture Maps release files on S3 -> raw/<type>.parquet, clipped to the game's bbox. usage: fetch.py type [type...]"""
import os, sys, time, urllib.parse, pyarrow.dataset as ds, pyarrow.parquet as pq, pyarrow.compute as pc, pyarrow as pa, pyarrow.fs as fs
from concurrent.futures import ThreadPoolExecutor
REL='2026-12-16.0'; W,S,E,N=-71.1035,42.3385,-71.0375,42.3715
TH=dict(building='buildings',building_part='buildings',segment='transportation',place='places',land='base',land_use='base',water='base',infrastructure='base')
u=urllib.parse.urlparse(os.environ.get('HTTPS_PROXY') or os.environ.get('https_proxy') or '')
kw=dict(anonymous=True,region='us-west-2',tls_ca_file_path=os.environ.get('SSL_CERT_FILE') or '/root/.ccr/ca-bundle.crt')
if u.hostname: kw['proxy_options']=urllib.parse.urlunparse(('http',u.netloc,'','','',''))
s3=fs.S3FileSystem(**kw); pa.set_io_thread_count(48)
def one(t):
    t0=time.time(); d=f'overturemaps-us-west-2/release/{REL}/theme={TH[t]}/type={t}'
    files=[f.path for f in s3.get_file_info(fs.FileSelector(d)) if f.is_file]
    def meta(p):
        f=pq.ParquetFile(p,filesystem=s3); m=f.metadata; hit=[]
        ix={m.schema.column(i).path:i for i in range(m.num_columns)}
        for g in range(m.num_row_groups):
            r=m.row_group(g); st={k:r.column(ix['bbox.'+k]).statistics for k in('xmin','xmax','ymin','ymax')}
            if st['xmin'].min<=E and st['xmax'].max>=W and st['ymin'].min<=N and st['ymax'].max>=S: hit.append(g)
        return p,hit
    with ThreadPoolExecutor(32) as ex: hits=[h for h in ex.map(meta,files) if h[1]]
    out=[]
    for p,g in hits:
        tb=pq.ParquetFile(p,filesystem=s3).read_row_groups(g); b=tb['bbox']; b=b.combine_chunks()
        f=lambda k: pc.struct_field(b,k)
        out.append(tb.filter(pc.and_(pc.and_(pc.less(f('xmin'),E),pc.greater(f('xmax'),W)),pc.and_(pc.less(f('ymin'),N),pc.greater(f('ymax'),S)))))
    r=pa.concat_tables(out,promote_options='default'); pq.write_table(r,f'raw/{t}.parquet'); print(t,len(files),'files',sum(len(h[1]) for h in hits),'groups',r.num_rows,'rows',round(time.time()-t0),'s',flush=True)
for t in sys.argv[1:]: one(t)
