// Heading-based source citations. No external fetches or source-content claims.
export function sourceLocator(manifest,id,headings,{dm=false}={}){
 if(manifest?.schema!=="dmgpt-source-access-1"||!Array.isArray(manifest.sources))throw Error("invalid source manifest");
 const source=manifest.sources.find(s=>s.id===id);if(!source)throw Error("unknown source");
 if(!Array.isArray(headings)||!headings.length||headings.length>8||headings.some(h=>typeof h!=="string"||!h.trim()||h.length>180||/[\r\n]/.test(h)))throw Error("provide section heading path");
 if(source.category==="adventure"&&!dm)throw Error("adventure heading paths are DM-only");
 const path=headings.map(h=>h.trim());
 const indexVerified=source.headingSamples?.some(h=>JSON.stringify(h)===JSON.stringify(path))??false;
 return {source:id,title:source.title,headings:path,locator:path.join(" > "),citation:source.title+" — "+path.join(" > "),indexVerified,contentVerified:false,requiresSourceInspection:true,...(source.indexUrl?{indexUrl:source.indexUrl}:{})};
}
