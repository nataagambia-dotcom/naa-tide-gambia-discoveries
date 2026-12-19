// exceljs is loaded only when a spreadsheet is actually read or written.
const excel=async()=>(await import('exceljs')).default;
export function csvCell(v) { let s=String(v);if(/^[\s\u0000-\u001f]*[=+@-]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'; }
export function exportCsv(rows) { return '\uFEFFpath,label,value\r\n'+rows.map(r=>[JSON.stringify(r.path),r.label,JSON.stringify(r.value)].map(csvCell).join(',')).join('\r\n')+'\r\n'; }
export function parseCsv(text) {
  text=text.replace(/^\uFEFF/,'');let rows=[],row=[],cell='',quoted=false;
  for(let i=0;i<text.length;i++){const ch=text[i];if(ch==='"'){if(quoted&&text[i+1]==='"'){cell+='"';i++;}else quoted=!quoted;}else if(ch===','&&!quoted){row.push(cell);cell='';}else if((ch==='\n'||ch==='\r')&&!quoted){if(ch==='\r'&&text[i+1]==='\n')i++;row.push(cell);if(row.some(x=>x!==''))rows.push(row);row=[];cell='';}else cell+=ch;}
  if(quoted)throw new Error('Unclosed CSV quote.');if(cell||row.length){row.push(cell);rows.push(row);}return rows;
}
function fromTable(table) {
  const headers=table.shift();if(!headers)throw new Error('Empty import.');
  const pi=headers.indexOf('path'),vi=headers.indexOf('value');if(pi<0||vi<0)throw new Error('Import requires path and value columns.');
  return table.filter(r=>r.some(v=>v!=='')).map((r,i)=>{try{return {path:JSON.parse(r[pi]),value:JSON.parse(r[vi])};}catch{throw new Error(`Row ${i+2}: path/value must contain valid JSON. Export a template first.`);}});
}
export async function exportExcel(rows) {
  const ExcelJS=await excel(),book=new ExcelJS.Workbook(),sheet=book.addWorksheet('Content');sheet.columns=[{header:'path',key:'path',width:35},{header:'label',key:'label',width:60},{header:'value',key:'value',width:100}];
  sheet.getRow(1).font={bold:true,name:'Arial'};sheet.views=[{state:'frozen',ySplit:1}];
  for(const row of rows){const value=JSON.stringify(row.value);if(value.length>32767)throw new Error('A record exceeds Excel’s 32,767-character cell limit. Export CSV or JSON instead.');sheet.addRow({path:JSON.stringify(row.path),label:row.label,value});}
  return book.xlsx.writeBuffer();
}
export async function decodeImport(bytes,type) {
  if(bytes.length>16*1024*1024)throw new Error('Import exceeds 16 MB.');
  if(type==='csv')return fromTable(parseCsv(bytes.toString('utf8')));
  if(type==='json'){const data=JSON.parse(bytes.toString('utf8'));return Array.isArray(data)?data:data.records;}
  if(type==='xlsx'){
    const ExcelJS=await excel(),book=new ExcelJS.Workbook();await book.xlsx.load(bytes);const sheet=book.worksheets[0];if(!sheet)throw new Error('No worksheet.');if(sheet.rowCount>2001||sheet.columnCount>20)throw new Error('Worksheet is too large.');
    const table=[];sheet.eachRow(r=>{const cells=[];r.eachCell({includeEmpty:true},c=>{if(c.type===ExcelJS.ValueType.Formula)throw new Error('Formulas are not accepted in content imports.');cells.push(c.text);});table.push(cells);});return fromTable(table);
  }throw new Error('Use .csv, .xlsx or .json.');
}
