// Editorial equivalences only: distinct spiritual concepts remain distinct.
export const categoryNames=['caminho espiritual','gnosis e sabedoria universal','consciência e autoconhecimento','alma e transfiguração','vida, morte e renascimento','campos espirituais e ser humano','vida cotidiana e relações'];
const aliases={
 'busca pela verdade':'busca da verdade','chakras':'chacras','consciencia':'consciência',
 'escola da rosacruz áurea':'rosacruz áurea','karma':'carma','transformação de consciência':'transformação da consciência',
 'espiritualidade moderna':'espiritualidade contemporânea','conexão divina':'conexão com o divino',
 'jornada espiritual':'caminho espiritual','significado da vida':'sentido da vida','significado do existir':'sentido da vida','significado da existência':'sentido da vida',
 'crescimento espiritual':'desenvolvimento espiritual'
};
export const canonicalTag=value=>{const key=String(value??'').normalize('NFC').toLocaleLowerCase('pt-BR').replace(/\s+/g,' ').trim();return aliases[key]||key;};
export const canonicalTags=values=>[...new Set(values.map(canonicalTag).filter(Boolean))];
export function categoriesFor(tags){
 const t=canonicalTags(tags).join(' '),out=[];
 if(/caminho|busca|rosacruz|inici|mestre|desenvolvimento espiritual|orientação espiritual/.test(t))out.push(categoryNames[0]);
 if(/gnosis|sabedoria|hermetismo|filosofia|tradições/.test(t))out.push(categoryNames[1]);
 if(/consciência|autoconhecimento|autodescoberta|autoexploração|sentido|existência|identidade|ego/.test(t))out.push(categoryNames[2]);
 if(/alma|alquimia|transfiguração|transmutação|renascimento espiritual|transformação|centelha/.test(t))out.push(categoryNames[3]);
 if(/morte|reencarnação|carma|destino|samsara/.test(t))out.push(categoryNames[4]);
 if(/corpo|campo|chacra|kundalini|astral|energia|prana|akáshic|cósmic|mônada/.test(t))out.push(categoryNames[5]);
 if(/gerações|emoç|ansiedade|medo|preocupação|educação|sociedade|conflito|palavra|responsabilidade|guerra/.test(t))out.push(categoryNames[6]);
 return out.length?out:[categoryNames[0]];
}
