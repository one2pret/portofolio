// Menyusun halaman dari konten.json. Isi dan tampilan diubah lewat Pages CMS, bukan di sini.
{
const e=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const src=p=>e(String(p||'').replace(/^\/+/,''));            // alamat relatif: jalan di github.io maupun domain sendiri
const link=u=>/^https?:\/\//i.test(u||'')?e(u):'';
const hex=(w,d)=>/^#[0-9a-f]{6}$/i.test(w||'')?w:d;
const L=w=>[1,3,5].map(i=>parseInt(w.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0);
const kontras=w=>1.05/(L(w)+.05)>=4.5?'#ffffff':'#14151c';   // teks putih atau gelap, dipilih otomatis
const poin=t=>{const m=/^([^:]{1,16}):\s(.+)$/.exec(t);return m?`<b>${e(m[1])}:</b> ${e(m[2])}`:e(t)};
const daftar=a=>Array.isArray(a)?a:[];

function gaya(t={}){
  const r=document.documentElement,u=hex(t.warna_utama,'#2438d6'),a=hex(t.warna_aksen,'#ff7657');
  for(const[k,v]of[['--blue',u],['--diutama',kontras(u)],['--coral',a],['--diaksen',kontras(a)]])r.style.setProperty(k,v);
  if(u.toLowerCase()!=='#2438d6')r.style.setProperty('--link','currentColor');
  if(t.huruf&&/^[\w ]+$/.test(t.huruf)){r.style.setProperty('--huruf',`"${t.huruf}"`);
    if(t.huruf!=='Plus Jakarta Sans')document.getElementById('font').href=`https://fonts.googleapis.com/css2?family=${t.huruf.replace(/ /g,'+')}:wght@400;500;600;700;800&display=swap`}
  r.dataset.huruf=t.ukuran_teks||'sedang';
  if(t.mode==='terang')r.dataset.theme='light';if(t.mode==='gelap')r.dataset.theme='dark';
}
const visual=k=>{
  const tpl=k.visual!=='gambar'&&document.getElementById('v-'+k.visual);
  if(k.gambar)return`<div class="shot"><img src="${src(k.gambar)}" loading="lazy" alt="Tampilan ${e(k.judul)}"></div>`;
  return tpl?tpl.innerHTML:'';
};
const posisi=(k,i)=>({'gambar-kanan':'','gambar-kiri':' balik','gambar-lebar':' lebar'})[k.tata_letak]??(i%2?' balik':'');
const tombol=(t,l)=>t&&link(l)?`<a class="btn isi" href="${link(l)}" target="_blank" rel="noopener">${e(t)}</a>`:'';
const foto=(g,j)=>g?`<img src="${src(g)}" loading="lazy" alt="${e(j)}">`:'';
// Tata letak untuk bagian tambahan. Menambah layout baru: tulis satu fungsi di sini, lalu daftarkan namanya di .pages.yml.
const kepala=t=>`<h2>${e(t.judul)}</h2>${t.paragraf?`<p class="antar">${e(t.paragraf)}</p>`:''}`;
const judulItem=i=>link(i.link)?`<a href="${link(i.link)}" target="_blank" rel="noopener">${e(i.judul)}</a>`:e(i.judul);
const tataLetak={
  kartu:t=>`${kepala(t)}<ul class="kartu">${daftar(t.item).map(i=>`<li>${foto(i.gambar,i.judul)}<div><h3>${judulItem(i)}</h3><p>${e(i.isi)}</p></div></li>`).join('')}</ul>${tombol(t.teks_tombol,t.link_tombol)}`,
  galeri:t=>`${kepala(t)}<div class="galeri">${daftar(t.item).filter(i=>i.gambar).map(i=>`<figure>${foto(i.gambar,i.judul)}<figcaption>${judulItem(i)}</figcaption></figure>`).join('')}</div>${tombol(t.teks_tombol,t.link_tombol)}`,
  daftar:t=>`${kepala(t)}<dl class="peta">${daftar(t.item).map(i=>`<div class="polos"><dt>${judulItem(i)}</dt><dd>${e(i.isi)}</dd></div>`).join('')}</dl>${tombol(t.teks_tombol,t.link_tombol)}`,
  'teks-gambar':t=>`<div class="karya"><div class="teks">${kepala(t)}${daftar(t.item).length?`<ul>${daftar(t.item).map(i=>`<li><b>${judulItem(i)}</b> ${e(i.isi)}</li>`).join('')}</ul>`:''}${tombol(t.teks_tombol,t.link_tombol)}</div><div>${t.gambar?`<div class="shot">${foto(t.gambar,t.judul)}</div>`:''}</div></div>`,
  ajakan:t=>`<div class="ajakan">${kepala(t)}${tombol(t.teks_tombol,t.link_tombol)}</div>`
};
const bebas=(t,i)=>`<section class="band latar-${['putih','lembut','utama'].includes(t.latar)?t.latar:'putih'}" id="tambahan-${i+1}">${(tataLetak[t.tata_letak]||tataLetak.kartu)(t)}</section>`;
const susun={
  karya:d=>`<main id="karya">${daftar(d.karya).filter(k=>k.tampil!==false).map((k,i)=>`<section class="band karya${i%2?' tint':''}${posisi(k,i)}"><div class="teks">${k.status?`<span class="status${k.sorot?' on':''}">${e(k.status)}</span>`:''}<h2>${e(k.judul)}</h2><p>${e(k.ringkasan)}</p><ul>${daftar(k.poin).map(p=>`<li>${poin(p)}</li>`).join('')}</ul>${k.teknologi?`<p class="tek">${e(k.teknologi)}</p>`:''}</div><div>${visual(k)}${k.keterangan?`<p class="ket">${e(k.keterangan)}</p>`:''}</div></section>`).join('')}</main>`,
  kecocokan:({kecocokan:c={}})=>`<section class="band apotek" id="kecocokan"><h2>${e(c.judul)}</h2><p>${e(c.paragraf)}</p><dl class="peta">${daftar(c.baris).map(b=>`<div${b.sorot?' class="baru"':''}><dt>${e(b.fitur)}</dt><dd>${e(b.isi)}</dd><dd>${e(b.status)}</dd></div>`).join('')}</dl></section>`,
  cara:({cara:c={}})=>`<section class="band" id="cara"><h2>${e(c.judul)}</h2><ol class="langkah">${daftar(c.langkah).map(l=>`<li><h3>${e(l.judul)}</h3><p>${e(l.isi)}</p></li>`).join('')}</ol></section>`,
  kontak:({kontak:c={},pembuka:p={}})=>{
    const n=String(c.whatsapp||'').replace(/\D/g,''),wa=n.replace(/^0/,'62');
    const baris=[['Nama',e(p.nama)],['WhatsApp',n&&`<a href="https://wa.me/${wa}" target="_blank" rel="noopener">${n.replace(/^62/,'0').replace(/(\d{4})(?=\d)/g,'$1-')}</a>`],['Email',c.email&&`<a href="mailto:${e(c.email)}">${e(c.email)}</a>`],['Lokasi',e(c.lokasi)]];
    return`<footer class="band kontak" id="kontak"><div><h2>${e(c.judul)}</h2><p>${e(c.paragraf)}</p></div><dl>${baris.filter(b=>b[1]).map(b=>`<div><dt>${b[0]}</dt><dd>${b[1]}</dd></div>`).join('')}</dl></footer>`}
};
function halaman(d){
  gaya(d.tampilan);
  const p=d.pembuka||{},b=daftar(d.bagian).filter(x=>x.tampil!==false&&susun[x.nama]);
  const menu={karya:'Karya',kecocokan:d.kecocokan?.teks_menu||'Kecocokan',cara:'Cara kerja',kontak:'Kontak'};
  const extra=daftar(d.tambahan).map((t,i)=>({t,i})).filter(x=>x.t.tampil),ada=b.map(x=>x.nama);
  const di=n=>extra.filter(x=>(ada.includes(x.t.letak)?x.t.letak:'pembuka')===n);
  const menuExtra=n=>di(n).filter(x=>x.t.teks_menu).map(x=>`<a href="#tambahan-${x.i+1}">${e(x.t.teks_menu)}</a>`).join(''),isiExtra=n=>di(n).map(x=>bebas(x.t,x.i)).join('');
  document.title='Portofolio '+(p.nama||'');
  document.getElementById('isi').innerHTML=`<header class="hero band"><nav aria-label="Utama"><b>${e(p.merek||p.nama)}</b>${menuExtra('pembuka')}${b.map(x=>`<a href="#${x.nama}">${e(menu[x.nama])}</a>${menuExtra(x.nama)}`).join('')}</nav>
<div class="intro"><h1>${e(p.judul)}</h1><div><p>${e(p.paragraf)}</p>${link(p.link_tombol)&&p.teks_tombol?`<a class="btn" href="${link(p.link_tombol)}" target="_blank" rel="noopener">${e(p.teks_tombol)}</a>`:''}</div></div>
<div class="stage">${p.gambar_laptop?`<div class="web"><i>${e(p.alamat_di_gambar)}</i><img src="${src(p.gambar_laptop)}" alt="Tampilan di layar laptop"></div>`:''}${p.gambar_hp?`<div class="hp"><img src="${src(p.gambar_hp)}" alt="Tampilan di layar ponsel"></div>`:''}</div></header>`+isiExtra('pembuka')+b.map(x=>susun[x.nama](d)+isiExtra(x.nama)).join('');
  if(location.hash.length>1)document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
fetch('konten.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw r.status;return r.json()}).then(halaman).catch(x=>{console.error(x);document.getElementById('isi').innerHTML='<p class="galat">Halaman belum bisa dimuat. Coba muat ulang sebentar lagi.</p>'});
}
