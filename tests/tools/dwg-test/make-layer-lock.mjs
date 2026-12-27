/* SPDX-License-Identifier: Apache-2.0 */
import { writeDwg } from '../../../app/dwg/write.js';
import { writeFileSync } from 'node:fs';
// Original geometry in millimetres. The writer assigns fresh document GUIDs.
// Run from the source checkout to regenerate the example, outside the test mirror.
const p = (x,y) => ({x,y,z:0});
const line = (start,end) => ({type:'LINE',layer:'0', start,end});
const model = {
  version:'AC1032', header:{INSUNITS:4, MEASUREMENT:1},
  tables:{ layers:[{name:'0',color:{index:7}}, {name:'Guides',color:{index:3}}] },
  blocks:[
    {name:'*Model_Space',entities:[
      line(p(0,0),p(20,0)),
      {type:'LEADER',layer:'Guides',vertices:[p(2,0),p(4,-4),p(8,-4)],annotType:3,pathType:0},
      // A stale stored measurement leaves the anonymous dimension graphic as the display fallback.
      {type:'DIMENSION',dimType:33,layer:'Guides',block:'*D1',style:'Standard',
        defPoint:p(20,4),textMid:p(10,5),xline1:p(0,0),xline2:p(20,0),measurement:19},
      {type:'HATCH',layer:'0',solid:true,pattern:'SOLID',loops:[{flags:1,polyline:{closed:true,vertices:[p(12,-2),p(16,-2),p(16,-5),p(12,-5)]}}]}
    ]},
    {name:'*Paper_Space',entities:[]},
    {name:'*D1',base:p(0,0),entities:[
      line(p(0,0),p(0,4)),line(p(20,0),p(20,4)),line(p(0,4),p(20,4)),
      {type:'TEXT',layer:'0',insert:p(10,5),height:1,value:'20'}
    ]}
  ]
};
const {bytes,report}=writeDwg(model,{version:'AC1032',created:new Date('2000-01-01T00:00:00Z')});
if (Object.keys(report.skipped||{}).length) throw Error(JSON.stringify(report.skipped));
writeFileSync(new URL('../../../fixtures/dwg/layer-lock.dwg', import.meta.url), bytes);
