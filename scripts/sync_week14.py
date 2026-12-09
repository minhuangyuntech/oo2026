"""Rebuild Week 14 web lessons from the trilingual student slide source."""
from pathlib import Path
import json
ROOT=Path(__file__).resolve().parents[1]
raw=json.loads((ROOT/'content/week14-slides.json').read_text(encoding='utf-8'))
result={}
labels={'python':'Python','html':'HTML','javascript':'JavaScript / JSX','shell':'Terminal','bash':'Bash','powershell':'PowerShell','text':'Configuration / text'}
for lang,deck in raw.items():
    slides=[]
    for d in deck:
        slide={'number':d['number'],'title':d['title'].replace('\n',' '),'body':[]}
        if d.get('intro'):slide['intro']=d['intro']
        if d.get('code'):slide['body'].append({'type':'code','text':d['code'],'language':d['language'],'label':labels[d['language']]})
        if d.get('rows'):slide['body'].append({'type':'table','rows':d['rows']})
        if d.get('nodes'):slide['flow']=d['nodes']
        if d.get('detail'):slide['body'].append({'type':'text','text':d['detail']})
        slide['body'].extend({'type':'text','text':text} for text in d.get('items',[]))
        if d.get('note'):slide['body'].append({'type':'text','text':d['note']})
        if d.get('sources'):
            slide['body'].append({'type':'heading','text':{'zh':'官方文件與參考','en':'Documentation and references','ja':'公式ドキュメントと参考資料'}[lang]})
            slide['body'].extend({'type':'text','text':url} for url in dict.fromkeys(d['sources']))
        slides.append(slide)
    result[lang]={'source':f'week-14-{lang}.pptx','sourceLanguage':lang,'download':f'week-14-{lang}.pptx','examples':'ai-course-feedback-analyzer.zip','slides':slides}
(ROOT/'content/week14-lessons.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print('Week 14: 3 languages, 67 slides each, copyable code and native web flows')
