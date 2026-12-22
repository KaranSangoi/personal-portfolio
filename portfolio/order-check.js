(function () {
 'use strict';
 const MAX=1000000;
 const headings=[['item','product','sku'],['ordered','expected','quantity ordered'],['invoiced','billed','quantity invoiced']];
 function csvCells(text,delimiter){
  const cells=[];let current='',quoted=false,closed=false;
  for(let i=0;i<text.length;i++){
   const c=text[i];
   if(quoted){
    if(c==='"'){if(text[i+1]==='"'){current+='"';i++;}else{quoted=false;closed=true;}}
    else current+=c;
   }else if(c===delimiter){cells.push(current.trim());current='';closed=false;}
   else if(c==='"'&&!current.trim()&&!closed){current='';quoted=true;}
   else if(c==='"'||(closed&&c!==' '))throw Error('Check the quotation marks on this line.');
   else current+=c;
  }
  if(quoted) throw Error('Close the quoted item name.');
  cells.push(current.trim());return cells;
 }
 function parseOrder(value){
  if(typeof value!=='string'||value.length>6000)throw Error('Use no more than 6,000 characters.');
  const lines=value.replace(/^\uFEFF/,'').split(/\r?\n/).map((line,index)=>({line:line.trim(),number:index+1})).filter(x=>x.line);
  let begin=-1,delimiter='',ref='Sample order';
  for(let i=0;i<lines.length;i++){
   const line=lines[i].line;
   const found=line.match(/\border\s*(?:#|no\.?\s*)?\s*([a-z0-9-]{1,24})\b/i);
   if(found&&(line.startsWith('Subject:')||/^order\s*#/i.test(line)))ref='Order #'+found[1];
   const delim=line.includes('\t')?'\t':',';
   if(!line.includes(delim))continue;
   const parts=csvCells(line,delim).map(x=>x.toLowerCase());
   if(parts.length===3&&parts.every((x,j)=>headings[j].includes(x))){begin=i+1;delimiter=delim;break;}
  }
  if(begin<0)throw Error('Add a header line: Item,Ordered,Invoiced.');
  if(lines.length-begin>50)throw Error('Use no more than 50 item lines.');
  const rows=[];
  for(let i=begin;i<lines.length;i++){
   const {line,number}=lines[i];let parts;
   try{parts=csvCells(line,delimiter);}catch(e){throw Error('Line '+number+': '+e.message);}
   if(parts.length!==3||!parts[0]||parts[0].length>80)throw Error('Line '+number+': add one item name (80 characters max), ordered quantity and invoiced quantity.');
   const [item,a,b]=parts;
   if(!/^\d{1,7}$/.test(a)||!/^\d{1,7}$/.test(b)||Number(a)>MAX||Number(b)>MAX)throw Error('Line '+number+': use whole quantities from 0 to 1,000,000.');
   const ordered=Number(a),invoiced=Number(b);
   rows.push({item,ordered,invoiced,difference:invoiced-ordered,reviewed:false});
  }
  if(!rows.length)throw Error('Add at least one item beneath the header.');
  return {ref,rows};
 }
 const quote=value=>{
  let string=String(value);
  if(typeof value==='string'&&/^[\t\r\s]*[=+@-]/.test(string))string="'"+string;
  return '"'+string.replaceAll('"','""')+'"';
 };
 const exportOrder=order=>{
  const rows=[['Order','Item','Ordered','Invoiced','Difference','Review status'],...order.rows.map(x=>[order.ref,x.item,x.ordered,x.invoiced,x.difference,x.difference?(x.reviewed?'Reviewed':'Needs review'):'Matches'])];
  return rows.map(row=>row.map(quote).join(',')).join('\r\n')+'\r\n';
 };
 if(typeof module==='object'&&module.exports){module.exports={parseOrder,exportOrder};return;}
 const form=document.querySelector('[data-order-form]');if(!form)return;
 const text=form.querySelector('textarea'),rowsEl=document.querySelector('[data-order-rows]'),status=document.querySelector('[data-order-status]'),download=document.querySelector('[data-order-export]');
 const count=document.querySelector('[data-order-count]'),ref=document.querySelector('[data-order-ref]');
 const sample=text.defaultValue;
 let model=null,checked="";
 const node=(tag,cls,value)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(value!==undefined)el.textContent=value;return el;};
 const notify=(message,error=false)=>{status.dataset.kind=error?'error':'ok';status.textContent=message;};
 const pending=()=>model?.rows.filter(x=>x.difference&&!x.reviewed).length??0;
 function render(){
  const diff=pending();count.textContent=diff?diff+' needs review':model.rows.some(x=>x.difference)?'Review complete':'All lines match';
  count.dataset.clean=String(!diff);ref.textContent=model.ref+' · '+model.rows.length+(model.rows.length===1?' line':' lines');
  download.disabled=Boolean(diff)||text.value!==checked;
  rowsEl.replaceChildren(...model.rows.map((row,i)=>{
   const article=node('article','order-row'+(row.difference?' is-difference':''));
   const labels=node('div');const shift=row.difference?Math.abs(row.difference)+(row.difference>0?' more invoiced':' fewer invoiced'):'Matches';
   labels.append(node('strong','',row.item),node('span','order-row-state',row.reviewed?'Reviewed · '+shift:shift));article.append(labels);
   const qty=node('dl');for(const [label,key] of [['Ordered','ordered'],['Invoiced','invoiced']]){const g=node('div');g.append(node('dt','',label),node('dd','',row[key]));qty.append(g);}article.append(qty);
   if(row.difference){
    const action=node('button','order-review-action',row.reviewed?'Undo review':'Mark reviewed');
    action.type='button';action.dataset.row=String(i);action.setAttribute('aria-label',(row.reviewed?'Undo review for ':'Mark reviewed: ')+row.item);
    action.addEventListener('click',()=>{row.reviewed=!row.reviewed;render();rowsEl.querySelector('button[data-row="'+i+'"]')?.focus({preventScroll:true});notify(pending()?pending()+' line(s) still need review.':'Review complete. You can download the CSV.');});
    article.append(action);
   }
   return article;
  }));
 }
 function run(announce){
  try{model=parseOrder(text.value);checked=text.value;text.removeAttribute('aria-invalid');render();if(announce)notify(pending()?pending()+' line(s) need review.':'Checked. All lines match.');}
  catch(err){model=null;rowsEl.replaceChildren();count.textContent='Check the sample';count.dataset.clean='false';ref.textContent='No new review results';download.disabled=true;text.setAttribute('aria-invalid','true');notify(err.message,true);text.focus({preventScroll:true});}
 }
 text.addEventListener('input',()=>{download.disabled=!model||Boolean(pending())||text.value!==checked;if(text.value!==checked)notify('Sample changed. Run the order check again before downloading.');});
 form.addEventListener('submit',e=>{e.preventDefault();run(true);});
 document.querySelector('[data-order-reset]').addEventListener('click',()=>{text.value=sample;run(true);});
 download.addEventListener('click',()=>{
  if(!model||pending()||text.value!==checked)return;
  const url=URL.createObjectURL(new Blob([exportOrder(model)],{type:'text/csv;charset=utf-8'}));
  const link=node('a');link.href=url;link.download='supplier-order-review.csv';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
  notify('Review CSV downloaded. No order was sent.');
 });
 run(false);
})();
