import {translate,type Lang} from './i18n';
export type SystemId = 'skeletal'|'muscular'|'arterial'|'venous'|'nervous'|'digestive'|'respiratory'|'urinary'|'reproductive'|'lymphatic'|'endocrine'|'integumentary'|'connective'|'sensory'|'cardiac';
export const SYSTEMS: {id:SystemId;color:string}[] = [
 {id:'skeletal',color:'#e2d9ba'},
 {id:'muscular',color:'#a85b50'},
 {id:'cardiac',color:'#b96760'},
 {id:'sensory',color:'#b0c8ce'},
 {id:'arterial',color:'#c05245'},
 {id:'venous',color:'#527c9f'},
 {id:'nervous',color:'#d8b565'},
 {id:'respiratory',color:'#b98991'},
 {id:'digestive',color:'#b8916b'},
 {id:'urinary',color:'#b47961'},
 {id:'lymphatic',color:'#879f7c'},
 {id:'endocrine',color:'#c5a09a'},
 {id:'reproductive',color:'#bda098'},
 {id:'integumentary',color:'#ba9b7d'},
 {id:'connective',color:'#aec3bb'},
];
export interface Part {id:string;name:string;conceptId:string;system:SystemId;chunk:number;positions:number;normals:number;indices:number;vertexCount:number;indexCount:number;bounds:[number[],number[]]}
export interface Concept {id:string;name:string;elements:string[]}
export interface Atlas {version:string;sex?:'male';source?:string;scope?:string;parts:Part[];concepts:Concept[];chunks:{url:string;bytes:number;gzip?:string;gzipBytes?:number}[];triangles:number}
export type View = 'three-quarter'|'front'|'back'|'side';
export interface SceneState {inspectorOpen?:boolean;explode:number;visible:SystemId[];selected:string[];isolate:boolean;view:View;rotate:boolean;reset:number}
export const DEFAULT_VISIBLE:SystemId[] = ['cardiac','sensory','skeletal','muscular','arterial','venous','nervous','respiratory','digestive','urinary','lymphatic','endocrine','reproductive','connective'];
const EXPLANATION_KEYS:Record<string,string> = {
 'heart':'explanation.heart',
 'liver':'explanation.liver',
 'brain':'explanation.brain',
 'stomach':'explanation.stomach',
 'spleen':'explanation.spleen',
 'pancreas':'explanation.pancreas',
 'urinary bladder':'explanation.urinary_bladder',
 'trachea':'explanation.trachea',
 'diaphragm':'explanation.diaphragm',
};
export function systemName(id:SystemId,lang:Lang){return translate(lang,`system.${id}`);}
export function hasExplanation(name:string){return !!EXPLANATION_KEYS[name.toLowerCase()];}
export function explanation(name:string,system:SystemId,lang:Lang){
 const key=EXPLANATION_KEYS[name.toLowerCase()];
 if(key)return translate(lang,key);
 return translate(lang,`system.${system}.desc`);
}
