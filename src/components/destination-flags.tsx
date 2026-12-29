import {MapPin} from "lucide-react";
import {useLanguage} from "./language";

const destinations = [
  ["도미니카", "do", "도미니카 공화국", "Dominican Republic"],
  ["제주", "kr", "대한민국", "South Korea"],
  ["일본", "jp", "일본", "Japan"],
  ["폴란드", "pl", "폴란드", "Poland"],
  ["콜롬비아", "co", "콜롬비아", "Colombia"],
  ["튀니지", "tn", "튀니지", "Tunisia"],
  ["니콰라과", "ni", "니콰라과", "Nicaragua"],
  ["페루", "pe", "페루", "Peru"],
] as const;

export function flagPath(code:string) {
  return "/outreach2027/flags/" + code + ".svg";
}

function codesFor(name:string) {
  const normalized=name.replace(/니카라과/g,"니콰라과");
  return destinations.filter(([place])=>normalized.includes(place));
}

export function mapFlag(name:string) {
  const country=codesFor(name)[0];
  return country ? flagPath(country[1]) : undefined;
}

export function DestinationFlags({name}:{name:string}) {
  const {l}=useLanguage();
  const countries=codesFor(name);
  if(!countries.length) return <MapPin size={20}/>;
  return <span className={"destination-flags"+(countries.length===2?" split-flags":"")}>{countries.map(([,code,ko,en])=>
    <img key={code} src={flagPath(code)} width="26" height="20" alt={l(ko,en)}/>
  )}</span>;
}
