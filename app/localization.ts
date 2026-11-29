import namesZh from './names-zh.json' with {type:'json'};
import namesUg from './names-ug.json' with {type:'json'};
import type {Lang} from './i18n';

const translations:{zh:Record<string,string>;ug:Record<string,string>}={zh:namesZh,ug:namesUg};
export function localizedName(name:string,lang:Lang):string{
 if(lang==='en')return name;
 const key=name.toLowerCase();
 return translations[lang][key]??name;
}
export function matchesName(item:{id:string;name:string},query:string,lang:Lang='en'):boolean{
 const term=query.trim().toLowerCase();
 return localizedName(item.name,lang).toLowerCase().includes(term)||item.name.toLowerCase().includes(term)||item.id.toLowerCase().includes(term);
}
