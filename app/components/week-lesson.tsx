"use client";
import {orcaResourceNote,orcaLabels} from "../orca-data";
import {piResourceNote} from "../pi-agent-data";
import UbuntuDiagram from "./ubuntu-diagram";
import {ubuntuResourceNote} from "../ubuntu-data";
import {databaseResourceNote} from "../database-data";
import {djangoCaseResourceNote} from "../django-case-data";
import MblogDownload from "./mblog-download";

import {useEffect,useMemo,useRef,useState} from "react";
import Link from "next/link";
import CourseShell from "./course-shell";
import VariableReference from "./variable-reference";
import {variableText} from "../variable-text";
import ConceptFlow from "./concept-flow";
import LessonDiagram from "./lesson-diagram";
import Image from "next/image";
import {pypiResourceNote} from "../pypi-data";
import {week7ResourceNote} from "../week7-data";
import {week8ResourceNote} from "../week8-data";
import {week16ResourceNote} from "../week16-data";
import {week15ResourceNote} from "../week15-data";
import {week14ResourceNote} from "../week14-data";
import {week13ResourceNote} from "../week13-data";
import {week12ResourceNote} from "../week12-data";
import {testingResourceNote} from "../testing-data";
import {memoryResourceNote} from "../memory-data";
import {memoryPlayPath,memoryText} from "../memory/text";
import {pygameResourceNote} from "../pygame-data";
import {playPath,playText} from "../game/text";
import {djangoResourceNote} from "../django-data";
import {basePath,unitInfo,unitRanges,unitChapters,coursePath,ui,weekLabel,type UnitId,type BodyBlock,type Language,type Lesson} from "../data";

function LinkedText({text}:{text:string}) {
  const url=/((?:https?:\/\/|(?:docs\.python\.org|docs\.djangoproject\.com|minhuangyuntech\.github\.io|eclass\.yuntech\.edu\.tw)\/)[^\s<>]+)/g;
  return <>{text.split(url).map((part,i)=>part.includes("LOCAL_PORT")||part.startsWith("http://localhost:")?part:/^https?:\/\//.test(part)||/^(docs\.|minhuangyuntech\.|eclass\.)/.test(part)?<a key={i} href={part.startsWith("http")?part:`https://${part}`} target="_blank" rel="noreferrer">{part}</a>:part)}</>;
}
function ContentBlock({block,lang}:{block:BodyBlock;lang:Language}) {
  if(block.type==="reference"&&block.text?.startsWith("https://"))return <p><a href={block.text} target="_blank" rel="noreferrer">{block.label} ↗</a></p>;
  if(block.type==="code")return <CodeBlock code={block.text||""} lang={lang} codeLanguage={block.language} label={block.label}/>;
  if(block.type==="table")return <div className="lesson-table-scroll" tabIndex={0}><table><thead><tr>{block.rows?.[0]?.map((cell,i)=><th scope="col" key={i}><LinkedText text={cell}/></th>)}</tr></thead><tbody>{block.rows?.slice(1).map((row,i)=><tr key={i}>{row.map((cell,j)=><td key={j}><LinkedText text={cell}/></td>)}</tr>)}</tbody></table></div>;
  if(block.type==="heading")return <h4><LinkedText text={block.text||""}/></h4>;
  return <p><LinkedText text={block.text||""}/></p>;
}
function CodeBlock({code,output,lang,codeLanguage,label}:{code:string;output?:string;lang:Language;codeLanguage?:string;label?:string|null}){
  const [status,setStatus]=useState("idle");
  const codeRef=useRef<HTMLElement>(null);
  const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
  useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current);},[]);
  async function copy(){
    try{await navigator.clipboard.writeText(code);setStatus("copied");}
    catch{
      const selection=window.getSelection();
      if(codeRef.current&&selection){const range=document.createRange();range.selectNodeContents(codeRef.current);selection.removeAllRanges();selection.addRange(range);}
      setStatus("failed");
    }
    if(timer.current)clearTimeout(timer.current);
    timer.current=setTimeout(()=>setStatus("idle"),3500);
  }
  const t=ui[lang];
  return <div className={(codeLanguage==="orca-chat"||codeLanguage==="agent-prompt")?"lesson-code orca-chat":"lesson-code"}><div className="lesson-code-bar"><span>{label||({sql:"SQL · SQLite",shell:{zh:"終端機 · Windows / macOS / Linux",en:"Terminal · Windows / macOS / Linux",ja:"ターミナル · Windows / macOS / Linux"}[lang],powershell:"PowerShell · Windows",bash:"Terminal · macOS / Linux",html:"HTML · Django Template",css:"CSS",text:{zh:"文字／目錄",en:"Text / directory",ja:"テキスト／ディレクトリ"}[lang]} as Record<string,string>)[codeLanguage||""]||t.code}</span><button onClick={copy} aria-live="polite">{status==="copied"?`✓ ${t.copied}`:status==="failed"?t.copyFailed:t.copy}</button></div><pre tabIndex={0}><code ref={codeRef}>{code}</code></pre>{status==="failed"&&<p className="copy-help" role="status">{t.selectText}</p>}{output&&<div className="lesson-output"><span>{t.output}</span><pre>{output}</pre></div>}</div>;
}

export default function WeekLesson({lang,week,lesson}:{lang:Language;week:UnitId;lesson:Lesson}){
  const t=ui[lang],info=unitInfo(lang,week),ranges=unitRanges(week),names=unitChapters(lang,week);
  const download=lesson.download===null?undefined:lesson.download||`week-${week}-${week===4?"zh":lang}.pptx`;
  const examples=lesson.examples||(typeof week==="number"&&week>=3?`week-${week}-examples.zip`:undefined);
  const sourceIsChinese=lesson.sourceLanguage==="zh"||week===4;
  const previous:UnitId|undefined=week==="pi-agent"?"ubuntu-deploy":week==="testing"?16:week===16?15:week===15?14:week===14?13:week===13?12:week==="ubuntu-deploy"?"django-case":week==="databases"?"pypi":week==="django-case"?"django":week==="pypi"?"memory":week===12?8:week===8?7:week===7?6:week==="memory"?"pygame":week==="orca"?"pi-agent":week==="pygame"?"orca":week==="django"?"gui":week==="gui"?"testing":week>1?week-1:undefined;
  const next:UnitId|undefined=week==="pi-agent"?"orca":week==="orca"?"pygame":week==="testing"?"gui":week==="ubuntu-deploy"?"pi-agent":week==="databases"?undefined:week==="django-case"?"ubuntu-deploy":week==="pypi"?"databases":week===16?"testing":week===15?16:week===14?15:week===13?14:week===12?13:week===8?12:week===7?8:week===6?7:week==="memory"?"pypi":week==="pygame"?"memory":week==="django"?"django-case":week==="gui"?"django":week<6?week+1:"gui";
  const [query,setQuery]=useState("");
  const [completed,setCompleted]=useState<number[]>([]);
  const [active,setActive]=useState(1);
  const [tocOpen,setTocOpen]=useState(false);
  useEffect(()=>{
    try{
      const stored=JSON.parse(localStorage.getItem(`oo2026-read-${week}`)||"[]");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if(Array.isArray(stored))setCompleted([...new Set(stored.filter(x=>Number.isInteger(x)&&x>=1&&x<=ranges.length))]);
    }catch{/* Local storage is optional. */}
  },[week,ranges.length]);
  useEffect(()=>{
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries)if(entry.isIntersecting){
        const chapter=Number((entry.target as HTMLElement).dataset.chapter);
        setActive(chapter);
        try{localStorage.setItem("oo2026-last-read",JSON.stringify({week,chapter}));}catch{}
      }
    },{rootMargin:"-90px 0px -65% 0px",threshold:0});
    document.querySelectorAll(".lesson-chapter").forEach(element=>observer.observe(element));
    return ()=>observer.disconnect();
  },[week,query]);
  function toggleChapter(chapter:number){
    const next=completed.includes(chapter)?completed.filter(n=>n!==chapter):[...completed,chapter];
    setCompleted(next);
    try{localStorage.setItem(`oo2026-read-${week}`,JSON.stringify(next));}catch{}
  }
  const chapters=useMemo(()=>ranges.map(([start,end],i)=>({index:i+1,title:names[i],slides:lesson.slides.filter(slide=>slide.number>=start&&slide.number<=end).filter(slide=>!query.trim()||JSON.stringify(slide).toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()))})),[ranges,names,lesson,query]);
  const toc=<><h2>{t.reading}</h2><nav aria-label={t.reading}>{names.map((name,i)=><a key={name} href={`#chapter-${i+1}`} className={active===i+1?"is-active":""} aria-current={active===i+1?"location":undefined} onClick={()=>{setQuery("");setTocOpen(false);}}><span>{completed.includes(i+1)?"✓":String(i+1).padStart(2,"0")}</span>{name}</a>)}</nav>{(week==="pygame"||week==="memory")&&<a className="toc-download" href="#variables" onClick={()=>setTocOpen(false)}>{variableText[lang].title} ↗</a>}{week==="django-case"&&<a className="toc-download" href="#mblog-download">↓ mblog ZIP</a>}<a className="toc-download" href="#resources">↓ {t.resources}</a><div className="reading-progress"><div><b>{t.progress}</b><span>{completed.length} / {ranges.length}</span></div><progress value={completed.length} max={ranges.length} aria-label={t.progress}/><p>{t.local}</p></div></>;
  const orcaDownloads = week==="orca" && (
    <div className="resource-links">
      <a className="action-primary" href={`${basePath}/materials/orca-demo-${lang}.html`} target="_blank" rel="noopener noreferrer">{{zh:"試逛島日文具",en:"Try the shop",ja:"お店を試す"}[lang]} ↗</a>
      <a className="action-secondary" href="#chapter-6">{{zh:"多代理分工範例",en:"Agent teamwork",ja:"分担の実例"}[lang]} ↓</a>
      <a className="action-secondary" href={`${basePath}/materials/orca-team-${lang}.html`} target="_blank" rel="noopener noreferrer">{{zh:"試用分工完成版",en:"Try the team result",ja:"共同制作の完成版"}[lang]} ↗</a>
      {[`orca-${lang}.pptx`, `orca-${lang}.pdf`, `orca-guide-${lang}.pdf`, `orca-shop-${lang}.zip`].map((file,i)=>(
        <a key={file} className="action-secondary" download href={`${basePath}/materials/${file}`}>↓ {orcaLabels[lang][i]}</a>
      ))}
    </div>
  );
  return <CourseShell lang={lang} week={week}><main id="main-content" className="week-content" tabIndex={-1}>
    <header className="week-heading"><div className="week-heading-meta"><span className="week-badge">{weekLabel(lang,week)}</span><span>{info.tag}</span></div><h1>{info.title}</h1><p>{info.summary}</p><div className="week-heading-bottom"><span>{ranges.length} {t.chapters}<i/> {lesson.slides.length} {week==="ubuntu-deploy"?t.topics:t.slides}<i/> {week===16?{zh:"多代理協作",en:"Agent teamwork",ja:"共同作業"}[lang]:week==="orca"?"Orca Chat":"Python 3.12+"}</span><button className="print-button" onClick={()=>window.print()}>{t.print} ↗</button></div></header>
    <div className="week-reading-layout"><div className="reading-main">
      {week===16&&<section className="lesson-resources">
        <h2>{t.resources}</h2><p>{week16ResourceNote[lang]}</p>
        <div className="resource-links">
          <a className="action-primary" href="#chapter-1">{{zh:"林老師的兩份報告",en:"Professor Lin’s two reports",ja:"林先生の2つの報告書"}[lang]} ↓</a>
          <a className="action-secondary" href={`${basePath}/materials/week-16-demo-${lang}.html`} target="_blank" rel="noopener noreferrer">{{zh:"開啟雙分頁模擬",en:"Try the two-tab simulation",ja:"2タブの模擬画面を開く"}[lang]} ↗</a>
          <a className="action-secondary" download href={`${basePath}/materials/week-16-reports.zip`}>↓ {{zh:"兩份 Excel 對照檔",en:"Both Excel reports",ja:"比較用のExcel 2点"}[lang]} ZIP</a>
          <a className="action-secondary" href="#chapter-5">{{zh:"多代理分工",en:"Team assignments",ja:"担当の分け方"}[lang]} ↓</a>
          <a className="action-secondary" download href={`${basePath}/materials/week-16-prompts-${lang}.txt`}>↓ {{zh:"19 段提示詞",en:"19 prompts",ja:"依頼文19例"}[lang]}</a>
          <a className="action-secondary" download href={`${basePath}/materials/week-16-${lang}.pptx`}>↓ PPTX</a>
          <a className="action-secondary" download href={`${basePath}/materials/week-16-${lang}.pdf`}>↓ PDF</a>
          <a className="action-secondary" download href={`${basePath}/materials/week-16-agent-lab.zip`}>↓ {{zh:"範例包",en:"Examples",ja:"サンプル"}[lang]} ZIP</a>
        </div>
      </section>}
      {week==="orca"&&<section className="lesson-resources"><h2>{t.resources}</h2><p>{orcaResourceNote[lang]}</p>{orcaDownloads}</section>}
      <section className="outcomes"><h2>{t.key}</h2><ol>{info.outcomes.map((outcome,i)=><li key={outcome}><span>0{i+1}</span>{outcome}</li>)}</ol></section>
      {(week==="pygame"||week===7||week===8)&&<section className="pygame-play-entry"><div><h2>{playText[lang].subtitle}</h2><p>{playText[lang].description}</p></div><Link className="action-primary" href={playPath(lang)}>▶ {playText[lang].launch}</Link></section>}
      {week==="memory"&&<section className="pygame-play-entry"><div><h2>{memoryText[lang].subtitle}</h2><p>{memoryText[lang].description}</p></div><Link className="action-primary" href={memoryPlayPath(lang)}>▶ {memoryText[lang].launch}</Link></section>}
      {(week==="pygame"||week==="memory")&&<a className="variable-entry" href="#variables"><span><b>{variableText[lang].title}</b><small>{variableText[lang].entry}</small></span><span aria-hidden="true">↓</span></a>}
      <div className="mobile-toc"><button aria-expanded={tocOpen} aria-controls="mobile-chapters" onClick={()=>setTocOpen(!tocOpen)}>{t.tocToggle}<span>{tocOpen?"−":"+"}</span></button>{tocOpen&&<div id="mobile-chapters">{toc}</div>}</div>
      <div className="lesson-search"><label htmlFor="lesson-search">{t.search}</label><div><span aria-hidden="true">⌕</span><input id="lesson-search" type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.search}/>{query&&<button onClick={()=>setQuery("")}>{t.clear}</button>}</div></div>
      {week!==1&&week!=="ubuntu-deploy"&&week!=="pi-agent"&&<p className="excerpt-note">{t.codeNote}</p>}
      <div aria-live="polite" className="search-status">{query&&`${chapters.reduce((sum,c)=>sum+c.slides.length,0)} ${t.topics}`}</div>
      {chapters.every(chapter=>chapter.slides.length===0)&&<p className="no-results">{t.noResults}</p>}
      {chapters.map(chapter=>chapter.slides.length>0&&<section key={chapter.index} id={`chapter-${chapter.index}`} data-chapter={chapter.index} className="lesson-chapter"><header className="chapter-heading"><span>{t.chapter} {String(chapter.index).padStart(2,"0")}</span><h2>{chapter.title}</h2></header>
        {chapter.slides.map(slide=><article className="lesson-topic" key={slide.number} id={`slide-${slide.number}`}><div className="topic-source">{week==="ubuntu-deploy"?{zh:"主題",en:"Topic",ja:"トピック"}[lang]:t.sourceSlide} {String(slide.number).padStart(2,"0")}</div><h3><a href={`#slide-${slide.number}`}>{slide.title}</a></h3>{slide.intro&&<p><LinkedText text={slide.intro}/></p>}{week===4&&<ConceptFlow slide={slide.number} lang={lang}/>} {slide.diagram&&(slide.diagram.startsWith("ubuntu-")?<UbuntuDiagram id={slide.diagram} lang={lang}/>:<LessonDiagram id={slide.diagram} lang={lang}/>)} {slide.image&&<figure className={slide.imageLayout==="wide"?"lesson-illustration":"gui-screenshot"}><div className="lesson-image-scroll" tabIndex={slide.imageLayout==="wide"?0:undefined}><Image src={`${basePath}${slide.image}`} alt={slide.imageAlt||""} width={slide.imageWidth||640} height={slide.imageHeight||480} unoptimized style={{width:"100%",height:"auto"}}/></div><figcaption>{slide.imageAlt}</figcaption></figure>} {slide.flow&&<ol className="pi-lesson-flow" aria-label={t.diagram}>{slide.flow.map((node,i)=><li key={i}><span>{node}</span>{i<slide.flow!.length-1&&<b aria-hidden="true">→</b>}</li>)}</ol>}{slide.code&&<CodeBlock code={slide.code} output={slide.output} lang={lang} codeLanguage={slide.codeLanguage}/>}{slide.snippets?.map((snippet,i)=><CodeBlock key={i} code={snippet.code} lang={lang} codeLanguage={snippet.language} label={snippet.label}/>)}<div className="topic-body">{slide.body.map((block,i)=><ContentBlock block={block} lang={lang} key={i}/>)}</div>{!slide.code&&slide.output&&<div className="standalone-output"><b>{t.output}</b><pre>{slide.output}</pre></div>}</article>)}
        {!query&&<button className={`chapter-complete ${completed.includes(chapter.index)?"is-complete":""}`} aria-pressed={completed.includes(chapter.index)} onClick={()=>toggleChapter(chapter.index)}><span aria-hidden="true">{completed.includes(chapter.index)?"✓":"○"}</span>{completed.includes(chapter.index)?t.done:t.mark}</button>}
      </section>)}
      {(week==="pygame"||week==="memory")&&<VariableReference key={week+lang} lang={lang} unit={week}/>}
      {week==="django-case"&&<MblogDownload lang={lang}/>}
      <section id="resources" className="lesson-resources"><p className="kicker">RESOURCES</p><h2>{t.resources}</h2><p>{week==="orca"?orcaResourceNote[lang]:week==="pi-agent"?piResourceNote[lang]:week==="ubuntu-deploy"?ubuntuResourceNote[lang]:week==="databases"?databaseResourceNote[lang]:week==="django-case"?djangoCaseResourceNote[lang]:week==="pypi"?pypiResourceNote[lang]:week===7?week7ResourceNote[lang]:week===8?week8ResourceNote[lang]:week===16?week16ResourceNote[lang]:week===15?week15ResourceNote[lang]:week===14?week14ResourceNote[lang]:week===13?week13ResourceNote[lang]:week===12?week12ResourceNote[lang]:week==="testing"?testingResourceNote[lang]:week==="memory"?memoryResourceNote[lang]:week==="pygame"?pygameResourceNote[lang]:week==="django"?djangoResourceNote[lang]:t.resourceNote}</p>{orcaDownloads}<div className="resource-links">{week!=="orca"&&download&&<a className="action-primary" download href={`${basePath}/materials/${download}`}>↓ {sourceIsChinese&&lang!=="zh"?t.chineseSource:t.download}<small>PPTX</small></a>}
        {(week===15||week===16)&&<a className="action-secondary" download href={`${basePath}/materials/week-${week}-${lang}.pdf`}>↓ {{zh:"下載 PDF 投影片",en:"Download PDF slides",ja:"スライドをダウンロード（PDF）"}[lang]}</a>}
        {week!=="orca"&&examples&&<a className="action-secondary" download href={`${basePath}/materials/${examples}`}>↓ {week===16?{zh:"Django 雙分頁範例與測試 ZIP",en:"Django two-tab example and tests ZIP",ja:"Djangoの2タブの例とテスト ZIP"}[lang]:week===15?{zh:"Git 離線範例庫與三語說明 ZIP",en:"Offline Git lab and guides ZIP",ja:"Gitオフライン教材と3言語ガイド ZIP"}[lang]:week===14?{zh:"AI 課程回饋分析器完整專案 ZIP",en:"Complete AI feedback analyzer ZIP",ja:"AI授業フィードバック分析アプリ完全版 ZIP"}[lang]:week==="ubuntu-deploy"?{zh:"mblog 完整專案 ZIP",en:"Complete mblog project ZIP",ja:"mblog 完全版 ZIP"}[lang]:week==="memory"?memoryText[lang].desktopDownload:week==="django-case"?{zh:"Django AI 範例 ZIP",en:"Django AI examples ZIP",ja:"Django AI サンプル ZIP"}[lang]:(week===12||week===13)?{zh:"範例專案 lab_monitor ZIP",en:"lab_monitor sample project ZIP",ja:"サンプルプロジェクト lab_monitor ZIP"}[lang]:week==="testing"?{zh:"成績簿範例專案 ZIP",en:"Grade book sample project ZIP",ja:"成績簿サンプルプロジェクト ZIP"}[lang]:t.examples}</a>}{week===15&&<a className="action-secondary" download href={`${basePath}/materials/ai-course-feedback-analyzer.zip`}>↓ {{zh:"第 14 週 Django 專案 ZIP",en:"Week 14 Django project ZIP",ja:"第14週 Djangoプロジェクト ZIP"}[lang]}</a>}</div>{week===16&&<p><a href={`${basePath}/archive/week-16/`}>{{zh:"原第 16 週補充教材 · LLM 整合與 Linux 部署",en:"Archived Week 16 · LLM integration and Linux deployment (Chinese)",ja:"旧第16週補足資料・LLM統合とLinuxへの配備（中国語）"}[lang]}</a></p>}{week===15&&<p><a href={`${basePath}/archive/week-15/`}>{{zh:"原第 15 週補充教材 · Python 網站與資料庫應用",en:"Archived Week 15 · Python web and database applications (Chinese)",ja:"旧第15週補足資料・PythonのWebとデータベース応用（中国語）"}[lang]}</a></p>}<p className="source-filename">{t.source}: {lesson.source}</p>{(week===4||week==="django")&&<p>{t.week4Note}</p>}<h3>{t.refs}</h3><ul><li><a href={`https://docs.python.org/${lang==="ja"?"ja/":""}3.12/tutorial/`} target="_blank" rel="noreferrer">Python 3.12 · Tutorial ↗</a></li><li><a href={`https://docs.python.org/${lang==="ja"?"ja/":""}3.12/reference/datamodel.html`} target="_blank" rel="noreferrer">Python · Data model ↗</a></li>{week==="orca"&&<><li><a href="https://orca.dev/docs/cli/orchestration">Orca Orchestration ↗</a></li><li><a href="https://orca.dev/docs/agents/native-chat">Orca Chat ↗</a></li><li><a href="https://orca.dev/docs/browser/design-mode">Design Mode ↗</a></li><li><a href="https://orca.dev/docs/remote-servers">Remote Orca Servers ↗</a></li></>}{week==="pi-agent"&&<><li><a href="https://github.com/earendil-works/pi">Pi · Documentation ↗</a></li><li><a href="https://openrouter.ai/docs/api/reference/limits">OpenRouter · Limits ↗</a></li><li><a href="https://github.com/minhuangyuntech/ollama-api-gateway">Lab · Ollama API Gateway ↗</a></li></>}{week==="ubuntu-deploy"&&<><li><a href="https://docs.python.org/3/library/venv.html">Python · venv ↗</a></li><li><a href="https://man.openbsd.org/ssh#L">OpenSSH · Local forwarding ↗</a></li><li><a href="https://www.freedesktop.org/software/systemd/man/latest/systemctl.html">systemd · systemctl ↗</a></li><li><a href="https://man7.org/linux/man-pages/man8/ss.8.html">Linux · ss ↗</a></li><li><a href="https://learn.microsoft.com/en-us/powershell/module/nettcpip/get-nettcpconnection">PowerShell · Get-NetTCPConnection ↗</a></li></>}{week==="databases"&&<><li><a href="https://docs.python.org/3/library/sqlite3.html">Python · sqlite3 ↗</a></li><li><a href="https://sqlite.org/lang.html">SQLite · SQL ↗</a></li><li><a href="https://www.mongodb.com/docs/languages/python/pymongo-driver/current/crud/">PyMongo · CRUD ↗</a></li></>}{week===4&&<li><a href={`https://docs.djangoproject.com/${lang==="ja"?"ja":"en"}/5.2/ref/models/instances/#validating-objects`} target="_blank" rel="noreferrer">Django 5.2 · Model validation ↗</a></li>}{(week==="django"||week==="django-case")&&<li><a href={`https://docs.djangoproject.com/${lang==="ja"?"ja":"en"}/5.2/intro/`} target="_blank" rel="noreferrer">Django 5.2 · Tutorial ↗</a></li>}{week==="pygame"&&<li><a href="https://www.pygame.org/docs/ref/sprite.html" target="_blank" rel="noreferrer">Pygame · Sprite / Group ↗</a></li>}{week==="memory"&&<li><a href="https://www.pygame.org/docs/" target="_blank" rel="noreferrer">Pygame · Documentation ↗</a></li>}{week===8&&<><li><a href="https://docs.python.org/3.12/library/abc.html" target="_blank" rel="noreferrer">Python · ABC ↗</a></li><li><a href="https://docs.python.org/3.12/library/typing.html#typing.Protocol" target="_blank" rel="noreferrer">Python · Protocol ↗</a></li><li><a href="https://www.pygame.org/docs/ref/sprite.html#pygame.sprite.Group.update" target="_blank" rel="noreferrer">Pygame · Group.update ↗</a></li></>}{(week===12||week===13)&&<><li><a href="https://docs.python.org/3.12/library/typing.html#typing.Protocol" target="_blank" rel="noreferrer">Python · Protocol ↗</a></li><li><a href="https://docs.python.org/3.12/library/dataclasses.html" target="_blank" rel="noreferrer">Python · dataclasses ↗</a></li><li><a href="https://docs.pytest.org/en/stable/getting-started.html" target="_blank" rel="noreferrer">pytest · Get Started ↗</a></li><li><a href="https://mermaid.js.org/syntax/sequenceDiagram.html" target="_blank" rel="noreferrer">Mermaid · Sequence diagrams ↗</a></li><li><a href="https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions" target="_blank" rel="noreferrer">GitHub Copilot · Repository custom instructions ↗</a></li></>}{week==="testing"&&<><li><a href={`https://docs.python.org/${lang==="ja"?"ja/":""}3.12/library/unittest.html`} target="_blank" rel="noreferrer">Python · unittest ↗</a></li><li><a href="https://docs.pytest.org/en/stable/getting-started.html" target="_blank" rel="noreferrer">pytest · Get Started ↗</a></li><li><a href="https://docs.pytest.org/en/stable/how-to/fixtures.html" target="_blank" rel="noreferrer">pytest · How to use fixtures ↗</a></li><li><a href="https://docs.pytest.org/en/stable/how-to/parametrize.html" target="_blank" rel="noreferrer">pytest · How to parametrize ↗</a></li></>}{week==="pypi"&&<><li><a href="https://packaging.python.org/en/latest/tutorials/packaging-projects/" target="_blank" rel="noreferrer">Python Packaging User Guide ↗</a></li><li><a href="https://packaging.python.org/en/latest/guides/using-testpypi/" target="_blank" rel="noreferrer">Using TestPyPI ↗</a></li><li><a href="https://app.haotool.org/ratewise/open-data/" target="_blank" rel="noreferrer">RateWise / HaoRate · Open data ↗</a></li></>}{week===6&&<li><a href="https://www.omg.org/spec/UML/2.5.1" target="_blank" rel="noreferrer">OMG · UML 2.5.1 ↗</a></li>}</ul></section>
      <nav className="week-pagination" aria-label={t.materials}>{previous?<Link href={coursePath(lang,previous)}><small>← {t.prev}</small><b>{unitInfo(lang,previous).title}</b></Link>:<Link href={coursePath(lang)}><small>← {t.back}</small></Link>}{next?<Link href={coursePath(lang,next)}><small>{t.next} →</small><b>{unitInfo(lang,next).title}</b></Link>:<Link href={`${coursePath(lang)}#full-outline`}><small>{t.allWeeks} →</small><b>{t.later}</b></Link>}</nav>
    </div><aside className="week-toc">{toc}</aside></div>
  </main></CourseShell>;
}
