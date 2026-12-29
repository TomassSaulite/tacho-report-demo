/*!
MIT License

Copyright (c) 2026 dddparser contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
(()=>{var fe=e=>Math.floor(Date.parse(e)/6e4),ue=e=>e.kind==="driving"||e.kind==="work",ve=e=>e.end-e.start;function ot(e){let t=[];for(let i of e){let r=fe(i.date);for(let s of i.parts){let n=r+s.start,a=r+s.end,o=t.at(-1);o&&o.end<n&&t.push({kind:"unknown",start:o.end,end:n}),o?.end===n&&o.kind===s.kind?o.end=a:t.push({kind:s.kind,start:n,end:a})}}return t}function at(e,t,i){let r=e.findIndex(ue);if(r<0)return;let s=e.findLastIndex(ue),n=e[r].start,a=e[s].end,o=0,c=0,d=0,u=0,f=!1,p=0,m=0,w=0,_=[];for(let h of e.slice(r,s+1)){let C=ve(h);ue(h)&&(o+=C,d<=360&&d+C>360&&_.push(h.start+360-d),d+=C,p=Math.max(p,d)),h.kind==="driving"&&(w=Math.max(w,C),u+=C,m=Math.max(m,u)),h.kind==="rest"&&C>=15&&(c+=C,d=0,C>=45||f&&C>=30?(u=0,f=!1):u>0&&(f=!0))}let v=o>540?45:o>360?30:0;return{start:n,end:a,leftKnown:t,rightKnown:i,work:o,breaks:c,required:v,nonstop:w,longestDrive:m,longestWork:p,overruns:_,shortBreak:t&&i&&c<v}}function ct(e){let t=[],i=!1,r=[];function s(n){let a=at(r,i,n);a&&t.push(a),r=[],i=n}for(let n of ot(e))n.kind==="unknown"?s(!1):n.kind==="rest"&&ve(n)>=540?s(!0):r.push(n);return s(!1),t}function xe(e,t){let i=(t.places??[]).map(n=>({at:fe(n.time),type:n.entryType.split("_")[0],country:n.country})).filter(n=>Number.isFinite(n.at)).sort((n,a)=>n.at-a.at),r=(t.borderCrossings??[]).map(n=>({at:fe(n.position?.timestamp),from:n.countryLeft,to:n.countryEntered})).filter(n=>Number.isFinite(n.at)),s=ct(e);for(let n of s)n.begin=[],n.endMarks=[];for(let n of i){if(!["begin","end"].includes(n.type))continue;let a=n.type==="begin"?"start":"end",o,c=1/0;for(let d of s){let u=Math.abs(d[a]-n.at);u<c&&(o=d,c=u)}c<=60&&o[a==="start"?"begin":"endMarks"].push(n)}for(let n of s)for(let[a,o,c]of[["begin",n.leftKnown,n.start],["endMarks",n.rightKnown,n.end]]){let d=n[a],u=new Set(d.map(m=>m.country)),f=d[0]?.country,p=d.length?u.size>1?"Conflicting marks":!f||f.startsWith("#")?"Unknown country":"Recorded":o?i.length?c<i[0].at-60?"History unavailable":"No nearby mark":"No place data":"Partial period";n[a]={marks:d,status:p}}return{rows:s,entries:i,borders:r}}var dt={1:"A",2:"AL",3:"AND",4:"ARM",5:"AZ",6:"B",7:"BG",8:"BIH",9:"BY",10:"CH",11:"CY",12:"CZ",13:"D",14:"DK",15:"E",16:"EST",17:"F",18:"FIN",19:"FL",20:"FO",21:"UK",22:"GE",23:"GR",24:"H",25:"HR",26:"I",27:"IRL",28:"IS",29:"KZ",30:"L",31:"LT",32:"LV",33:"M",34:"MC",35:"MD",36:"MK",37:"N",38:"NL",39:"P",40:"PL",41:"RO",42:"RSM",43:"RUS",44:"S",45:"SK",46:"SLO",47:"TM",48:"TR",49:"UA",50:"V",53:"SRB",54:"MNE",56:"KG",253:"EC",254:"WLD"};function be(e){return e===0||e===255?null:dt[e]??`#${e.toString(16).padStart(2,"0")}`}var lt={0:"general_event",1:"insertion_of_non_valid_card",2:"card_conflict",3:"time_overlap",4:"driving_without_appropriate_card",5:"card_insertion_while_driving",6:"last_card_session_not_correctly_closed",7:"over_speeding",8:"power_supply_interruption",9:"motion_data_error",10:"vehicle_motion_conflict",11:"time_conflict_gnss_vs_vu",12:"communication_error_remote_communication_facility",13:"absence_of_position_information_from_gnss",14:"communication_error_external_gnss_facility",15:"gnss_anomaly",16:"vu_security_breach",17:"motion_sensor_authentication_failure",18:"tachograph_card_authentication_failure",19:"unauthorised_change_of_motion_sensor",20:"card_data_input_integrity_error",21:"stored_user_data_integrity_error",22:"internal_data_transfer_error",23:"unauthorised_case_opening",24:"hardware_sabotage",25:"tamper_detection_of_gnss",26:"external_gnss_facility_authentication_failure",27:"external_gnss_facility_certificate_expired",28:"inconsistency_between_motion_data_and_activity",32:"sensor_security_breach",33:"sensor_authentication_failure",34:"sensor_stored_data_integrity_error",35:"sensor_internal_data_transfer_error",36:"sensor_unauthorised_case_opening",37:"sensor_hardware_sabotage",48:"recording_equipment_fault",49:"vu_internal_fault",50:"printer_fault",51:"display_fault",52:"downloading_fault",53:"sensor_fault",54:"internal_gnss_receiver_fault",55:"external_gnss_facility_fault",56:"remote_communication_facility_fault",57:"its_interface_fault",58:"internal_sensor_fault",64:"card_fault"};function _e(e){return lt[e]??`unknown_0x${e.toString(16).padStart(2,"0")}`}var Ce=["rest","availability","work","driving"],ut=["begin","end","begin_gnss","end_gnss","begin_its","end_its"];function $e(e){return ut[e]??`unknown_${e}`}var ft={1:"out_of_scope_begin",2:"out_of_scope_end",3:"ferry_train_crossing_begin",4:"ferry_train_crossing_end"};function Te(e){return ft[e]??`unknown_${e}`}var H=class extends Error{name="ParseError"},V=class{bytes;offset;constructor(t,i=0){this.bytes=t,this.offset=i}get remaining(){return this.bytes.length-this.offset}take(t){if(this.offset+t>this.bytes.length)throw new H(`Unexpected end of data at offset ${this.offset} (need ${t} bytes)`);let i=this.offset;return this.offset+=t,i}u8(){return this.bytes[this.take(1)]}u16(){let t=this.take(2);return this.bytes[t]<<8|this.bytes[t+1]}u24(){let t=this.take(3);return this.bytes[t]<<16|this.bytes[t+1]<<8|this.bytes[t+2]}u32(){let t=this.take(4);return this.bytes[t]*16777216+(this.bytes[t+1]<<16|this.bytes[t+2]<<8|this.bytes[t+3])}s24(){let t=this.u24();return t&8388608?t-16777216:t}raw(t){let i=this.take(t);return this.bytes.subarray(i,i+t)}skip(t){this.take(t)}time(){let t=this.u32();return t===0||t===4294967295?null:new Date(t*1e3).toISOString().replace(".000Z","Z")}date(){let t=this.raw(4),i=Array.from(t,o=>Ie(o)).join("");if(!/^\d{8}$/.test(i))return null;let[r,s,n]=[Number(i.slice(0,4)),Number(i.slice(4,6)),Number(i.slice(6,8))],a=new Date(Date.UTC(r,s-1,n));return s<1||n<1||a.getUTCMonth()!==s-1||a.getUTCDate()!==n?null:`${i.slice(0,4)}-${i.slice(4,6)}-${i.slice(6,8)}`}bcd(t){let i=Array.from(this.raw(t),r=>Ie(r)).join("");return/^\d+$/.test(i)?Number(i):null}ia5(t){return De(String.fromCharCode(...this.raw(t)))}text(t){let i=this.u8();return De(mt(i,this.raw(t)))}nation(){return be(this.u8())}vehicleRegistration(){let t=this.nation(),i=this.text(13);return!i&&!t?null:{nation:t,number:i}}odometer(){return this.u24()}};function Ie(e){let t=e>>4,i=e&15;return(t>9?"x":String(t))+(i>9?"x":String(i))}function De(e){return e.replace(/[\s\u0000ÿ]+$/u,"").replace(/^\u0000+/u,"")}var ne=new Map;function Ae(e){if(!ne.has(e))try{ne.set(e,new TextDecoder(e))}catch{ne.set(e,null)}return ne.get(e)}function mt(e,t){let i="iso-8859-1";e>=1&&e<=16?i=`iso-8859-${e}`:e===80?i="koi8-r":e===85&&(i="koi8-u");let r=Ae(i)??Ae("iso-8859-1");return r?r.decode(t):String.fromCharCode(...t)}function Se(e){let t=new V(e),i=t.u16(),r=t.u16(),s=e.subarray(4),n=s.length;if(n===0)return[];if(i>=n||r>=n)throw new H(`Activity pointers out of range (oldest ${i}, newest ${r}, size ${n})`);let a=(u,f)=>{let p=new Uint8Array(f);for(let m=0;m<f;m++)p[m]=s[(u+m)%n];return p},o=[],c=i,d=0;for(;;){let u=new V(a(c,4));u.skip(2);let f=u.u16();if(f<12||d+f>n)break;d+=f;let p=new V(a(c,f),4),m=p.time(),w=p.bcd(2),_=p.u16(),v=[];for(;p.remaining>=2;){let h=p.u16();if(h===65535||h===0&&v.length>0)continue;let C=pt(h,"card");C&&v.push(C)}if(m&&o.push({date:m.slice(0,10),presenceCounter:w,distanceKm:_,changes:v}),c===r)break;c=(c+f)%n}return o}function pt(e,t){let i=e&2047;if(i>=1440)return null;let r=(e&8192)===0,s=(e&16384)!==0,n={minute:i,time:`${String(Math.floor(i/60)).padStart(2,"0")}:${String(i%60).padStart(2,"0")}`,activity:Ce[e>>11&3],slot:e&32768?"co-driver":"driver",crew:s&&(t==="vu"||r),cardInserted:r};return t==="card"&&(n.manual=!r&&s),n}function ie(e){let t=e.changes.filter(r=>Number.isInteger(r.minute)&&r.minute>=0&&r.minute<1440).sort((r,s)=>r.minute-s.minute),i=[];return t.forEach((r,s)=>{let n=t[s+1]?.minute??1440;n>r.minute&&i.push({activity:r.activity,slot:r.slot,cardInserted:r.cardInserted,manual:r.manual??!1,start:r.minute,end:n})}),i}var D={ICC:2,IC:5,APPLICATION_IDENTIFICATION:1281,EVENTS_DATA:1282,FAULTS_DATA:1283,DRIVER_ACTIVITY_DATA:1284,VEHICLES_USED:1285,PLACES:1286,CURRENT_USAGE:1287,CONTROL_ACTIVITY_DATA:1288,CARD_DOWNLOAD:1294,IDENTIFICATION:1312,DRIVING_LICENCE_INFO:1313,SPECIFIC_CONDITIONS:1314,VEHICLE_UNITS_USED:1315,GNSS_PLACES:1316,APPLICATION_IDENTIFICATION_V2:1317,PLACES_AUTHENTICATION:1318,GNSS_PLACES_AUTHENTICATION:1319,BORDER_CROSSINGS:1320,LOAD_UNLOAD_OPERATIONS:1321,LOAD_TYPE_ENTRIES:1328,WORKSHOP_CARD_DOWNLOAD:1289,CALIBRATION:1290,CONTROLLER_ACTIVITY_DATA:1292,COMPANY_ACTIVITY_DATA:1293,CARD_CERTIFICATE:49408,CARD_SIGN_CERTIFICATE:49409,CA_CERTIFICATE:49416,LINK_CERTIFICATE:49417},Me={1:"driver",2:"workshop",3:"control",4:"company"};function ht(e){let t=new V(e),i=[];for(;t.remaining>0;){if(t.remaining<5)return{files:i,error:`Trailing ${t.remaining} bytes at offset ${t.offset}`};let r=t.offset,s=t.u16(),n=t.u8(),a=t.u16();if(n>3)return{files:i,error:`Invalid file type ${n} for FID 0x${oe(s)} at offset ${r}`};if(a>t.remaining)return{files:i,error:`File 0x${oe(s)} at offset ${r} is truncated (${t.remaining} of ${a} bytes)`};i.push({fid:s,generation:n<2?1:2,signature:n%2===1,data:t.raw(a)})}return{files:i,error:null}}function Oe(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),i=t[0]===118&&t[1]===6?t.subarray(2):t;if(i[0]===118)throw new H("This is a vehicle unit download: use parseVehicleUnit");let{files:r,error:s}=ht(i),n=s?[s]:[];if(!r.some(f=>f.fid===D.IDENTIFICATION||f.fid===D.APPLICATION_IDENTIFICATION))throw new H(s??"Not a tachograph card file: no identification data");let a=r.find(f=>f.fid===D.APPLICATION_IDENTIFICATION&&!f.signature&&f.data.length>0),o=a&&Me[a.data[0]]||"driver",c=Re(r.filter(f=>f.generation===1&&!f.signature),1,o,n),d=r.filter(f=>f.generation===2&&!f.signature),u={cardType:o,generation:d.length?2:1,gen1:c,files:r,warnings:n};return d.length&&(u.gen2=Re(d,2,o,n),u.gen2Version=d.some(f=>f.fid===D.APPLICATION_IDENTIFICATION_V2)?2:1),u}function Re(e,t,i,r){let s={},n=new Set;for(let{fid:a,data:o}of e){if(n.has(a)){r.push(`Gen${t} file 0x${oe(a)} appears more than once: the later copy was ignored`);continue}if(n.add(a),o.length!==0)try{gt(s,a,o,t,i)}catch(c){let d=c instanceof Error?c.message:String(c);r.push(`Gen${t} file 0x${oe(a)} skipped: ${d}`)}}return At(s,e),s}function gt(e,t,i,r,s){let n=new V(i);switch(t){case D.IDENTIFICATION:e.identification=yt(n,s);break;case D.DRIVING_LICENCE_INFO:e.drivingLicence={issuingAuthority:n.text(35),issuingNation:n.nation(),number:n.ia5(16)};break;case D.CARD_DOWNLOAD:e.lastDownload=n.time();break;case D.EVENTS_DATA:e.events=E(n,24,Ne);break;case D.FAULTS_DATA:e.faults=E(n,24,Ne);break;case D.DRIVER_ACTIVITY_DATA:e.activity=Se(i);break;case D.VEHICLES_USED:{let a=n.u16();e.vehicles=W(E(n,r===1?31:48,o=>kt(o,r),!0),a);break}case D.PLACES:{let a=r===1?n.u8():n.u16();e.places=W(E(n,r===1?10:21,o=>vt(o,r),!0),a);break}case D.CURRENT_USAGE:{let a=n.time(),o=n.vehicleRegistration();e.currentUsage=a||o?{sessionOpenTime:a,vehicle:o}:null;break}case D.CONTROL_ACTIVITY_DATA:e.controlActivity=_t(n);break;case D.SPECIFIC_CONDITIONS:{r===2&&n.skip(2),e.specificConditions=E(n,5,Lt).filter(a=>a!==null).sort((a,o)=>(a.time??"").localeCompare(o.time??""));break}case D.VEHICLE_UNITS_USED:{let a=n.u16();e.vehicleUnits=W(E(n,10,bt,!0),a);break}case D.GNSS_PLACES:{let a=n.u16();e.gnssPlaces=W(E(n,18,xt,!0),a);break}case D.BORDER_CROSSINGS:{let a=se(n,17);e.borderCrossings=W(E(n,17,Ct,!0),a);break}case D.LOAD_UNLOAD_OPERATIONS:{let a=se(n,20);e.loadUnloadOperations=W(E(n,20,Tt,!0),a);break}case D.LOAD_TYPE_ENTRIES:{let a=se(n,5);e.loadTypeEntries=W(E(n,5,Dt,!0),a);break}case D.WORKSHOP_CARD_DOWNLOAD:s==="workshop"&&(e.calibrationsSinceDownload=n.u16());break;case D.CALIBRATION:e.calibrations=Rt(n,r);break;case D.CONTROLLER_ACTIVITY_DATA:{let a=n.u16(),o=r===1?46:47;e.controllerActivities=W(E(n,o,c=>Et(c,r),!0),a);break}case D.COMPANY_ACTIVITY_DATA:{let a=n.u16(),o=r===1?46:47;e.companyActivities=W(E(n,o,c=>Ot(c,r),!0),a);break}}}function se(e,t){return(e.remaining-2)%t===0?e.u16():e.u8()}function yt(e,t){let i=e.nation(),r=e.ia5(t==="driver"?14:13),s=e.ia5(t==="driver"?2:3),n={issuingNation:i,cardNumber:r+s,driverId:t==="driver"?r:"",issuingAuthority:e.text(35),issueDate:e.time(),validFrom:e.time(),expiryDate:e.time()};if(t==="driver")return{...n,surname:e.text(35),firstNames:e.text(35),birthDate:e.date(),preferredLanguage:e.ia5(2)};let a=e.text(35),o=e.text(35);return t==="company"?{...n,surname:"",firstNames:"",birthDate:null,preferredLanguage:e.ia5(2),organisationName:a,organisationAddress:o}:{...n,surname:e.text(35),firstNames:e.text(35),birthDate:null,preferredLanguage:e.ia5(2),organisationName:a,organisationAddress:o}}function E(e,t,i,r=!1){let s=[];for(;e.remaining>=t;){let n=new V(e.raw(t)),a=wt(n.bytes)?null:i(n);(a!==null||r)&&s.push(a)}return s}function W(e,t){let i=t+1<=e.length?t+1:0;return[...e.slice(i),...e.slice(0,i)].filter(r=>r!==null)}function wt(e){return e.every(t=>t===0)||e.every(t=>t===255)}function Ne(e){let t=e.u8(),i=e.time(),r=e.time(),s=e.vehicleRegistration();return!i&&!r?null:{type:_e(t),typeCode:t,begin:i,end:r,vehicle:s}}function q(e){let t=e.odometer();return t===16777215?null:t}function kt(e,t){let i={odometerBeginKm:q(e),odometerEndKm:q(e),firstUse:e.time(),lastUse:e.time(),registration:e.vehicleRegistration(),vuDataBlockCounter:e.bcd(2)};return t===2&&(i.vin=e.ia5(17)),i.firstUse||i.lastUse?i:null}function me(e){return{timestamp:e.time(),accuracy:e.u8(),latitude:Ee(e.s24()),longitude:Ee(e.s24())}}function Ee(e){if(e===8388607)return null;let t=Math.abs(e),i=Math.floor(t/1e3),r=t%1e3/10;return Math.sign(e)*Math.round((i+r/60)*1e6)/1e6}function vt(e,t){let i={time:e.time(),entryType:$e(e.u8()),country:e.nation(),region:e.u8(),odometerKm:q(e)};return t===2&&(i.gnss=me(e)),i}function xt(e){let t=e.time(),i=me(e),r=q(e);return t?{time:t,position:i,odometerKm:r}:null}function bt(e){let t=e.time();return t?{time:t,manufacturerCode:e.u8(),deviceId:e.u8(),softwareVersion:e.ia5(4)}:null}function _t(e){let t=e.u8(),i=e.time();e.skip(1);let r=e.nation(),s=e.ia5(16),n=e.vehicleRegistration(),a=e.time(),o=e.time();return i?{type:Fe(t),time:i,controlCardNumber:r?`${r} ${s}`:s,vehicle:n,downloadPeriodBegin:a,downloadPeriodEnd:o}:null}function Le(e){let t=me(e);return t.authenticated=Pe(e.u8()),t}function Pe(e){return e===1?!0:e===0?!1:null}function Ct(e){let t=e.nation(),i=e.nation(),r=Le(e);return{countryLeft:t,countryEntered:i,position:r,odometerKm:q(e)}}var $t=["unknown_0","load","unload","load_unload"];function Tt(e){let t=e.time(),i=e.u8(),r=Le(e),s=i>=1&&i<=3?$t[i]:`unknown_${i}`;return{time:t,operation:s,position:r,odometerKm:q(e)}}var It=["not_defined","goods","passengers"];function Dt(e){let t=e.time(),i=e.u8();return{time:t,loadType:It[i]??`unknown_${i}`}}function At(e,t){let i=n=>{let a=new Map,o=t.find(d=>d.fid===n);if(!o||o.data.length<2)return a;let c=new V(o.data);for(se(c,5);c.remaining>=5;){let d=c.time(),u=Pe(c.u8());d&&a.set(d,u)}return a},r=i(D.PLACES_AUTHENTICATION);for(let n of e.places??[])n.gnss&&n.time&&r.has(n.time)&&(n.gnss.authenticated=r.get(n.time));let s=i(D.GNSS_PLACES_AUTHENTICATION);for(let n of e.gnssPlaces??[])n.time&&s.has(n.time)&&(n.position.authenticated=s.get(n.time))}var St={0:"reserved",1:"activation",2:"first_installation",3:"installation",4:"periodic_inspection",5:"vrn_entry_by_company",6:"time_adjustment_without_calibration"};function Rt(e,t){e.skip(2);let i=e.u8(),r=t===1?[105]:[177,183,105],s=r.find(n=>e.remaining%n===0)??r[0];return W(E(e,s,n=>Nt(n,s>105)),i)}function Nt(e,t){let i=e.u8(),r={purpose:St[i]??`unknown_${i}`,vin:e.ia5(17),vehicle:e.vehicleRegistration(),wConstant:e.u16(),kConstant:e.u16(),tyreCircumferenceMm:Math.round(e.u16()/8),tyreSize:e.ia5(15),authorisedSpeedKmh:e.u8(),oldOdometerKm:q(e),newOdometerKm:q(e),oldTime:e.time(),newTime:e.time(),nextCalibrationDate:e.time(),vuPartNumber:e.ia5(16),vuSerialNumber:re(e),sensorSerialNumber:re(e)};return t&&(r.gnssSerialNumber=re(e),r.remoteCommunicationSerialNumber=re(e)),r.newTime||r.vin?r:null}function re(e){let t=e.raw(8);if(t.every(s=>s===0||s===255))return"";let i=(t[0]<<24>>>0)+(t[1]<<16)+(t[2]<<8)+t[3],r=Array.from(t.subarray(4,6),s=>s.toString(16).padStart(2,"0")).join("");return`${i}-${r}-${t[6].toString(16).padStart(2,"0")}${t[7].toString(16).padStart(2,"0")}`}function Ue(e,t){let i=e.u8(),r=e.nation(),s=e.ia5(16),n=t===2?e.u8():void 0;if(!s&&!r)return null;let a={cardType:Me[i]??null,nation:r,number:s};return n!==void 0&&(a.generation=n),a}function Fe(e){return{cardDownload:(e&128)!==0,vuDownload:(e&64)!==0,printing:(e&32)!==0,display:(e&16)!==0,calibrationCheck:(e&8)!==0}}function Et(e,t){let i=e.u8(),r=e.time(),s=Ue(e,t),n=e.vehicleRegistration(),a=e.time(),o=e.time();return r?{type:Fe(i),time:r,controlledCard:s,vehicle:n,downloadPeriodBegin:a,downloadPeriodEnd:o}:null}var Mt=["unknown_0","card_download","vu_download","vu_lock_in","vu_lock_out"];function Ot(e,t){let i=e.u8(),r=e.time(),s=Ue(e,t),n=e.vehicleRegistration(),a=e.time(),o=e.time();return r?{type:i>=1&&i<=4?Mt[i]:`unknown_${i}`,time:r,card:s,vehicle:n,downloadPeriodBegin:a,downloadPeriodEnd:o}:null}function Lt(e){let t=e.time(),i=e.u8();return!t&&i===0?null:{time:t,type:Te(i)}}function oe(e){return e.toString(16).padStart(4,"0")}var y={breakFull:45,breakFirst:15,breakSecond:30,continuousDriving:270,dailyDriving:540,extendedDailyDriving:600,weeklyDriving:3360,twoWeekDriving:5400,regularDailyRest:660,reducedDailyRest:540,splitFirstRest:180,weeklyRestReduced:1440,weeklyRestRegular:2700,weeklyRestWindow:6*1440,day:1440,week:7*1440};function je(e,t={}){let i=pe(t.timeZone??"UTC"),r=Pt(e),s=r[0],n=r.at(-1),a={periodStart:s?R(s.start):null,periodEnd:n?R(n.end):null,infringements:[],days:[],weeks:[],dailyRests:[],weeklyRests:[],remainingToday:y.extendedDailyDriving,remainingThisWeek:y.weeklyDriving};if(!s||!n)return a;let o=n.end,c=a.infringements,d=Ut(r),u=d.filter(b=>b.kind!=="rest"),f=u.filter(b=>b.kind==="driving"),p=d.filter(b=>b.kind==="rest"),{dayTotals:m,weekTotals:w}=Vt(r,i);a.days=[...m].sort((b,I)=>b[0]-I[0]).map(([b,I])=>({date:i.dateKey(b),...I})),a.weeks=[...w].sort((b,I)=>b[0]-I[0]).map(([b,I])=>({weekStart:i.dateKey(b),weekEnd:i.dateKey(b+6*y.day+720),...I})),jt(d,c);let _=u[0];_&&(a.remainingToday=Wt(u,f,p,o,i,a),Bt(p,_.start,o,a)),zt(w,c);let v=i.weekStart(o-1),h=w.get(v)?.driving??0,C=w.get(i.weekStart(v-720))?.driving??0;return a.remainingThisWeek=Math.max(0,Math.min(y.weeklyDriving-h,y.twoWeekDriving-h-C)),c.sort((b,I)=>b.start.localeCompare(I.start)||b.rule.localeCompare(I.rule)),a}function Pt(e){let t=e.map(n=>({day:n,base:Date.parse(`${n.date}T00:00:00Z`)/6e4})).filter(n=>Number.isFinite(n.base)).sort((n,a)=>n.base-a.base),i=[],r=n=>{if(n.end<=n.start)return;let a=i.at(-1);a&&a.end===n.start&&a.kind===n.kind&&a.crew===n.crew&&a.phantom===n.phantom?a.end=n.end:i.push(n)},s=null;for(let{day:n,base:a}of t){if(s!==null&&a<s)continue;s!==null&&a>s&&r({start:s,end:a,kind:"unknown",crew:!1,phantom:!0});let o=0;for(let c of ie(n)){r({start:a+o,end:a+c.start,kind:"unknown",crew:!1,phantom:!1});let d=n.changes.filter(u=>u.minute===c.start).at(-1);r({start:a+c.start,end:a+c.end,kind:c.cardInserted||c.manual?c.activity:"unknown",crew:d?.crew??!1,phantom:!1}),o=c.end}r({start:a+o,end:a+y.day,kind:"unknown",crew:!1,phantom:!1}),s=a+y.day}return i}function Ut(e){let t=[];for(let i of e){let r=i.kind==="unknown"?"rest":i.kind,s=t.at(-1);s&&s.end===i.start&&s.kind===r&&(r==="rest"||s.crew===i.crew)?s.end=i.end:t.push({start:i.start,end:i.end,kind:r,crew:r==="rest"?!1:i.crew})}return t}function pe(e){let t=e==="UTC"?null:new Intl.DateTimeFormat("en-US",{timeZone:e,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric"}),i=o=>{if(!t)return 0;let c={};for(let d of t.formatToParts(new Date(o*6e4)))c[d.type]=Number(d.value);return Date.UTC(c.year,c.month-1,c.day,c.hour,c.minute)/6e4-o},r=o=>Math.floor((o+i(o))/y.day),s=o=>{let c=o*y.day,d=c-i(c-i(c));if(r(d)>=o&&r(d-1)<o)return d;let u=c-y.day,f=c+y.day;for(;f-u>1;){let p=Math.floor((u+f)/2);r(p)>=o?f=p:u=p}return f};return{dayStart:o=>s(r(o)),nextDay:o=>{for(let c=r(o)+1;;c++){let d=s(c);if(d>o)return d}},weekStart:o=>{let c=r(o);return s(c-((c+3)%7+7)%7)},dateKey:o=>new Date((o+i(o))*6e4).toISOString().slice(0,10)}}function Ft(){return{driving:0,work:0,availability:0,rest:0,unknown:0}}function Vt(e,t){let i=new Map,r=new Map,s=(n,a)=>{let o=n.get(a);return o||n.set(a,o=Ft()),o};for(let n of e)if(!n.phantom)for(let a=n.start;a<n.end;){let o=Math.min(n.end,t.nextDay(a));s(i,t.dayStart(a))[n.kind]+=o-a,s(r,t.weekStart(a))[n.kind]+=o-a,a=o}return{dayTotals:i,weekTotals:r}}function jt(e,t){let i=0,r=!1,s=0,n=0,a=()=>{if(i>y.continuousDriving){let o=i-y.continuousDriving;t.push({rule:"continuous_driving",severity:X(o,30,90),start:R(s),end:R(n),measuredMinutes:i,limitMinutes:y.continuousDriving,message:`Driving of ${B(i)} without a qualifying break (limit ${B(y.continuousDriving)}; break 45 min, or 15 min followed by 30 min)`})}i=0,r=!1};for(let o of e){let c=o.end-o.start;o.kind==="driving"?(i===0&&(s=o.start),i+=c,n=o.end):o.kind==="rest"&&(c>=y.breakFull||r&&c>=y.breakSecond?a():i>0&&c>=y.breakFirst&&(r=!0))}a()}function Wt(e,t,i,r,s,n){let a=n.infringements,c=e[0].start,d=0,u=new Map;for(;;){let f=e.filter(k=>k.start>=c&&k.start<c+1800),p=f.some(k=>k.crew)&&f.every(k=>k.crew||k.start<c+60),m=c+(p?1800:y.day),w=i.filter(k=>k.end>c&&k.start<m),_=k=>Math.min(k.end,m)-Math.max(k.start,c),v;for(let[k,l]of w.entries()){let g=_(l),x;if(g>=y.regularDailyRest?x="regular":p&&g>=y.reducedDailyRest?x="crew":g>=y.reducedDailyRest&&(x=w.slice(0,k).some(S=>_(S)>=y.splitFirstRest)?"split":"reduced"),x){v={run:l,kind:x};break}}let h,C=!1;if(v){h=v.run.end;let k=Math.max(v.run.start,c);if(n.dailyRests.push({start:R(k),end:R(h),minutes:h-k,kind:v.kind}),v.kind==="reduced"&&++d>3){let l=Math.min(h,m)-k;a.push({rule:"daily_rest_reduced_limit",severity:"minor",start:R(k),end:R(k+l),measuredMinutes:l,limitMinutes:y.regularDailyRest,message:`Excess reduced daily rest (${B(l)}) between two weekly rests; at most three are allowed`})}h-k>=y.weeklyRestReduced&&(d=0)}else if(r<m)h=r,C=!0;else{let k=i.find(x=>x.end>c&&x.end-Math.max(x.start,c)>=y.reducedDailyRest);h=k?k.end:r,C=!k;let l=Math.max(0,...w.map(_)),g=y.reducedDailyRest-l;a.push({rule:"daily_rest",severity:X(g,60,120),start:R(c),end:R(m),measuredMinutes:l,limitMinutes:y.reducedDailyRest,message:`No daily rest completed within ${p?"30h (multi-manning, 9h required)":"24h (11h, 3h + 9h split, or 9h reduced)"}; longest rest in the period ${B(l)}`})}let b=0;for(let k of t)b+=Math.max(0,Math.min(k.end,h)-Math.max(k.start,c));let I=s.weekStart(c),U=u.get(I)??0,L=U<2?y.extendedDailyDriving:y.dailyDriving;if(b>L&&a.push({rule:"daily_driving",severity:X(b-L,120,270),start:R(c),end:R(h),measuredMinutes:b,limitMinutes:L,message:L===y.extendedDailyDriving?`Daily driving ${B(b)} exceeds the 10h maximum`:`Daily driving ${B(b)} exceeds 9h and the 10h extension was already used twice in the week of ${s.dateKey(I)}`}),C)return Math.max(0,L-b);b>y.dailyDriving&&u.set(I,U+1),c=h}}function Bt(e,t,i,r){let s=t,n=!1;for(;;){let a=s+y.weeklyRestWindow,o=e.filter(f=>f.start>=s&&f.start<=a),c=o.find(f=>f.end-f.start>=y.weeklyRestReduced);if(c){let f=c.end-c.start,p=f<y.weeklyRestRegular;r.weeklyRests.push({start:R(c.start),end:R(c.end),minutes:f,kind:p?"reduced":"regular"}),p&&n&&r.infringements.push({rule:"weekly_rest_reduced_consecutive",severity:"minor",start:R(c.start),end:R(c.end),measuredMinutes:f,limitMinutes:y.weeklyRestRegular,message:`Second reduced weekly rest (${B(f)}) in a row; one of two consecutive weekly rests must be a regular 45h rest`}),n=p,s=c.end;continue}if(i<=a||o.some(f=>f.end>=i))return;let d=Math.max(0,...o.map(f=>f.end-f.start));r.infringements.push({rule:"weekly_rest",severity:X(y.weeklyRestReduced-d,240,480),start:R(s),end:R(a),measuredMinutes:d,limitMinutes:y.weeklyRestReduced,message:`No weekly rest of at least 24h started within 6 x 24h of the previous weekly rest; longest rest ${B(d)}`});let u=e.find(f=>f.start>a&&f.end-f.start>=y.weeklyRestReduced);s=u?u.end:a,n=!1}}function zt(e,t){let i=[...e.keys()].sort((r,s)=>r-s);for(let[r,s]of i.entries()){let n=e.get(s).driving,a=s+y.week;n>y.weeklyDriving&&t.push({rule:"weekly_driving",severity:Ve(n,y.weeklyDriving),start:R(s),end:R(a),measuredMinutes:n,limitMinutes:y.weeklyDriving,message:`Weekly driving ${B(n)} exceeds 56h`});let o=i[r-1];if(o!==void 0&&Math.abs(s-o-y.week)<=60){let c=n+e.get(o).driving;c>y.twoWeekDriving&&t.push({rule:"two_week_driving",severity:Ve(c,y.twoWeekDriving),start:R(o),end:R(a),measuredMinutes:c,limitMinutes:y.twoWeekDriving,message:`Driving ${B(c)} in two consecutive weeks exceeds 90h`})}}}function X(e,t,i){return e>=i?"very_serious":e>=t?"serious":"minor"}function Ve(e,t){return X((e-t)/t*100,10,25)}function R(e){return new Date(e*6e4).toISOString().replace(".000Z","Z")}function B(e){return`${Math.floor(e/60)}h${String(e%60).padStart(2,"0")}`}var We=["driving","work","availability","rest","unknown"];function Gt(e){let t=[],i=new Map(e.changes.map(s=>[s.minute,s.crew])),r=0;for(let{start:s,end:n,cardInserted:a,manual:o,activity:c}of ie(e))r<s&&t.push({start:r,end:s,kind:"unknown"}),t.push({start:s,end:n,crew:(c==="driving"||c==="availability")&&!!i.get(s),kind:a||o?c:"unknown"}),r=n;return r<1440&&t.push({start:r,end:1440,kind:"unknown"}),t}function Be(e,{trimOpen:t=!0}={}){let i=Oe(e);if(i.cardType!=="driver")throw new Error("Unsupported card");let r=i.gen2??i.gen1,s=r.identification??i.gen1.identification,n=[s?.firstNames,s?.surname].filter(Boolean).join(" "),a=s?.expiryDate?.slice(0,10),o=[...i.warnings],c=r.activity??[];if(t&&c.length){let m=c.reduce((w,_)=>_.date>w?_.date:w,"");c=c.map(w=>{if(w.date!==m)return w;let _=w.changes.reduce((v,h)=>!v||h.minute>=v.minute?h:v,null);return _?.activity!=="driving"||!(_.cardInserted||_.manual)?w:(o.push("Final driving entry has no recorded end. Time from that entry to midnight is unknown."),{...w,changes:w.changes.map(v=>v===_?{...v,cardInserted:!1,manual:!1,crew:!1}:v)})})}let{days:d,infringements:u}=je(c);(!n||!a)&&o.push("Driver identification or expiry is incomplete."),d.length||o.push("No readable activity days. Driving times cannot be assessed.");let f=new Map;for(let m of c)f.has(m.date)?o.push("Duplicate day ignored: "+m.date):f.set(m.date,m);let p;for(let m of d){let w=Date.parse(m.date)/6e4;p&&w-p>1440&&o.push("Missing days before "+m.date+". Gaps may affect checks."),p=w,m.parts=Gt(f.get(m.date)),m.flags=[],u.forEach(({start:_,end:v},h)=>{let C=Date.parse(_)/6e4-w,b=Date.parse(v)/6e4-w;C<1440&&b>0&&m.flags.push({index:h,start:Math.max(0,C),end:Math.min(1440,b)})})}return{name:n,expiry:a,warnings:o,days:d,infringements:u,checks:xe(d,r),ferry:(r.specificConditions??[]).filter(m=>m.type==="ferry_train_crossing_begin"&&m.time).map(m=>Math.floor(Date.parse(m.time)/6e4))}}var ze=`* {
  box-sizing: border-box;
  print-color-adjust: exact;
}
body {
  margin: 0;
  background: #f1f5f8;
  color: #142942;
  font:
    14px/1.5 system-ui,
    sans-serif;
  font-variant-numeric: tabular-nums;
}
main {
  max-width: 1060px;
  margin: auto;
  padding: 28px;
}
header {
  background: #102844;
  color: white;
  border-radius: 18px;
  padding: 24px 30px;
}
.row,
.axis,
.totals {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}
header .row,
.axis {
  justify-content: space-between;
}
small {
  color: #7be6d6;
  font-weight: 700;
  letter-spacing: 2px;
}
h1 {
  font-size: 34px;
  margin: 12px 0 16px;
  overflow-wrap: anywhere;
}
.metrics {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border-top: 1px solid #37516a;
  padding-top: 16px;
  color: #bed0e5;
}
.metrics strong {
  display: block;
  color: white;
  font-size: 21px;
}
h2 {
  font-size: 20px;
  margin: 22px 0 10px;
}
article,
aside {
  background: white;
  border: 1px solid #dfe6ee;
  border-radius: 12px;
  padding: 16px 21px;
  margin-bottom: 10px;
  break-inside: avoid;
}
aside {
  background: #fff1cd;
  border-color: #efb13b;
  margin-top: 12px;
}
article:target {
  outline: 2px solid #cf3751;
}
a {
  background: #ffeaef;
  color: #a91e37;
  font-weight: 700;
  text-decoration: none;
  padding: 1px 7px;
  border-radius: 5px;
}
.totals {
  margin-left: auto;
  font-size: 13px;
  color: #52647a;
}
b {
  color: #132944;
}
i {
  display: inline-block;
  width: 9px;
  height: 9px;
  border-radius: 3px;
  margin-right: 5px;
}
.driving {
  background: #2462dc;
  fill: #2462dc;
}
.work {
  background: #ee9b2e;
  fill: #ee9b2e;
}
.availability {
  background: #9262ca;
  fill: #9262ca;
}
.rest {
  background: #44b9ac;
  fill: #44b9ac;
}
.unknown {
  background: #d5dde7;
  fill: #d5dde7;
}
svg {
  display: block;
  width: 100%;
  height: 31px;
  border-radius: 5px;
  margin-top: 11px;
}
.axis {
  color: #54687f;
  font: 12px monospace;
}
p,
footer {
  font-size: 13px;
  color: #506178;
}
article p {
  margin: 8px 0 0;
}
footer {
  padding: 10px 0;
}
@media (max-width: 900px) {
  .totals {
    width: 100%;
    gap: 6px 12px;
  }
}
@media (max-width: 650px) {
  main {
    padding: 12px;
  }
  header,
  article {
    padding: 15px;
  }
  .metrics {
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }
  .row {
    gap: 7px;
  }
  small {
    font-size: 10px;
  }
}
@media print {
  body {
    background: white;
  }
  main {
    padding: 0;
  }
  h2 {
    break-after: avoid;
  }
}
nav,
.stats {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 18px;
  margin-top: 12px;
}
nav a,
.jump {
  color: #174991;
  background: #deeafb;
}
summary {
  cursor: pointer;
  color: #174991;
  font-weight: 600;
}
details {
  padding: 10px 16px;
  background: white;
  border-radius: 10px;
}
.stats {
  justify-content: space-between;
  font-size: 13px;
  color: #52647a;
}
.stats b {
  display: block;
  font-size: 16px;
}
.review {
  color: #a62339;
  font-weight: 700;
}
`;var Yt={continuous_driving:"7",daily_driving:"6(1)",weekly_driving:"6(2)",two_week_driving:"6(3)",daily_rest:"8(2), 8(5)",daily_rest_reduced_limit:"8(4)",weekly_rest:"8(6)",weekly_rest_reduced_consecutive:"8(6)"},T=e=>String(e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Ge=e=>String(e).padStart(2,"0"),M=e=>Ge(Math.floor(e/60))+":"+Ge(e%60),Ke=e=>T(e.slice(0,16).replace("T"," ")),ae=e=>e[0].toUpperCase()+e.slice(1).replaceAll("_"," ");function Ht(e,t){let i=e.parts.map(({start:s,end:n,kind:a})=>`<rect class="${a}" x="${s}" width="${n-s}" height="28"><title>${ae(a)} \xB7 ${M(s)}\u2013${M(n)}</title></rect>`),r=e.flags.map(({index:s,start:n,end:a})=>`<a href="#flag-${s}"><rect fill="#ce3449" x="${n}" y="31" width="${Math.max(1,a-n)}" height="6"><title>Infringement #${s+1}</title></rect></a>`);return`<article id="d${e.date}"><div class="row"><strong>${e.date}</strong>
    ${t.map(({index:s,alert:n})=>`<a class="${n?"":"jump"}" href="#period-${s}">${n?"Review":"Period"} ${s+1}</a>`).join("")}
    ${e.flags.map(({index:s})=>`<a href="#flag-${s}">#${s+1}</a>`).join(" ")}
    <div class="totals">${We.map(s=>`<span><i class="${s}"></i>${ae(s)} <b>${M(e[s])}</b></span>`).join("")}</div></div>
    <svg role="img" aria-label="Activity for ${e.date} UTC" viewBox="0 0 1440 38" preserveAspectRatio="none">${i.join("")}${r.join("")}</svg>
    <div class="axis">${["00","04","08","12","16","20","24"].map(s=>`<span>${s}</span>`).join("")}</div></article>`}function qt(e,t,i){let r=i?`<a href="#d${i}">#${t+1}</a>`:`#${t+1}`;return`<article id="flag-${t}"><div class="row">${r}<strong>${T(ae(e.rule))}</strong>
    <span>Art. ${Yt[e.rule]??"\u2014"}</span><div class="totals">Limit <b>${M(e.limitMinutes)}</b> Actual <b>${M(e.measuredMinutes)}</b></div></div>
    <p>${Ke(e.start)} \u2013 ${Ke(e.end)} UTC \xB7 ${T(e.message)}</p></article>`}var P=e=>new Date(e*6e4).toISOString().slice(0,16).replace("T"," "),ee=e=>["No nearby mark","Unknown country","Conflicting marks"].includes(e);function Ye({marks:e,status:t}){let i=e.map(r=>`${T(r.country||"?")} \xB7 ${P(r.at).slice(11)}`).join(", ");return`<span class="${ee(t)?"review":""}">${t==="Recorded"?"":t+" "}${i}</span>`}function Zt(e,t){let{start:i,end:r,leftKnown:s,rightKnown:n,begin:a,endMarks:o,overruns:c,shortBreak:d,work:u,breaks:f,required:p,longestDrive:m,longestWork:w,nonstop:_}=e,v=!s||!n;return`<article id="period-${t}">
  <div class="row"><a class="jump" href="#d${P(i).slice(0,10)}">${P(i)} \u2192 ${P(r).slice(0,10)===P(i).slice(0,10)?P(r).slice(11):P(r)}</a>
  ${v?"<b>Partial period</b>":""}
  <div class="totals">Start ${Ye(a)} &nbsp; End ${Ye(o)}</div></div>
  <div class="stats">
  <span>Nonstop drive<b>${M(_)}</b></span>
  <span>Driving / 04:30<b class="${m>270?"review":""}">${M(m)}</b></span>
  <span>Work / 06:00<b class="${c.length?"review":""}">${M(w)}</b></span>
  <span>Total work<b>${M(u)}</b></span>
  <span>Breaks / minimum<b class="${d?"review":""}">${M(f)} / ${v?"\u2014":M(p)}</b></span></div>
  ${c.map(h=>`<p class="review">Work continued beyond six hours at <a href="#d${P(h).slice(0,10)}">${P(h)} UTC</a>.</p>`).join("")}
  ${d?`<p class="review">Qualifying breaks short by ${M(p-f)}.</p>`:""}
  ${m>270?'<p class="review">Driving exceeded 04:30 without a qualifying break.</p>':""}</article>`}function Jt({rows:e,entries:t,borders:i}){let r=e.filter(c=>ee(c.begin.status)||ee(c.endMarks.status)),s=e.filter(c=>c.overruns.length||c.shortBreak),n=e.filter(c=>c.longestDrive>270),a=e.flatMap((c,d)=>{let u=[];return n.includes(c)&&u.push("driving"),s.includes(c)&&u.push("working time"),r.includes(c)&&u.push("country marks"),u.length?[`<div><a href="#period-${d}">${P(c.start)}</a> \xB7 ${u.join(", ")}</div>`]:[]}),o=[...t.map(c=>[c.at,`${T(ae(c.type))} \xB7 ${T(c.country||"?")}`]),...i.map(c=>[c.at,`Border \xB7 ${T(c.from||"?")} \u2192 ${T(c.to||"?")}`])].sort((c,d)=>c[0]-d[0]);return`<nav><a href="#activity">Daily activity</a><a href="#checks">Work periods (${e.length})</a><a href="#findings">Infringements</a></nav>
  <p>Periods to review \xB7 ${n.length} driving \xB7 ${s.length} working time \xB7 ${r.length} country marks. ${t.length?"":"No dated country marks available."}</p>
  ${a.length?`<details><summary>Jump to a flagged period \xB7 ${a.length}</summary>${a.join("")}</details>`:""}
  <details><summary>Country log \xB7 ${t.length} marks \xB7 ${i.length} recorded crossings</summary>
  <p>UTC \xB7 Regulation 165/2014, Art. 34(7). Crossings are separate from start and end marks. Missing events cannot establish whether a border was crossed.</p>
  ${o.map(([c,d])=>`<div>${P(c)} &nbsp; ${d}</div>`).join("")}</details>`}function He({name:e,expiry:t,warnings:i,days:r,infringements:s,checks:n}){let a=[["Recorded days",r.length],["Driving",M(r.reduce((d,u)=>d+u.driving,0))],["Infringements",s.length],["Card expires",t||"Unknown"]],o=new Map;n.rows.forEach((d,u)=>{let f=d.longestDrive>270||d.overruns.length||d.shortBreak||ee(d.begin.status)||ee(d.endMarks.status);for(let p=Math.floor(d.start/1440)*1440;p<d.end;p+=1440){let m=P(p).slice(0,10);o.has(m)||o.set(m,[]),o.get(m).push({index:u,alert:f})}});let c=new Map;for(let d of r)for(let{index:u}of d.flags)c.has(u)||c.set(u,d.date);return`<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Driver activity \xB7 tacho-report</title><style>${ze}</style></head>
<body><main><header><div class="row"><small>\u25C9 &nbsp; TACHO-REPORT</small><small>DRIVER CARD &nbsp; / &nbsp; UTC</small></div>
<h1>${T(e||"Unknown driver")}</h1>
<div class="metrics">${a.map(([d,u])=>`<div>${d}<strong>${T(u)}</strong></div>`).join("")}</div></header>
${i.length?`<aside><strong>Potentially incomplete data</strong><ul>${i.map(d=>`<li>${T(d)}</li>`).join("")}</ul></aside>`:""}
<p>Indicative only. No certification or legal advice. Card signatures and completeness are unverified.</p>
${Jt(n)}
<h2 id="activity">Daily activity</h2>${r.map(d=>Ht(d,o.get(d.date)??[])).join("")}
<h2 id="checks">Work periods</h2>
<p>Longest runs per estimated period. Driving resets after 45 minutes or 15 then 30. Work includes driving and resets after 15 minutes of rest. Availability pauses both counters. Directive 2002/15/EC, Art. 5.</p>
<p>Country marks within \xB160 minutes of first and last work are shown for review. This matching window is an estimate. Gaps split periods. These checks are separate from the parser\u2019s findings.</p>
${n.rows.map(Zt).join("")||"<p>No recorded work.</p>"}
<h2 id="findings">Infringements \xB7 ${s.length}</h2>
${s.map((d,u)=>qt(d,u,c.get(u))).join("")||"<p>No findings returned. This does not establish compliance.</p>"}
<footer>Regulation (EC) 561/2006 \xB7 Durations in hours:minutes. Red lines show flagged periods.
Unknown time may count as rest in checks. Review gaps, ferry or train interruptions, weekly rest compensation,
international exceptions and other derogations manually. This report contains personal data.</footer>
</main></body></html>`}var O=e=>e.end-e.start;function qe(e){let t=[];for(let i of e){let r=t.at(-1);i.kind!=="unknown"&&i.kind!=="rest"?t.push(i):r?.kind==="rest"&&r.end===i.start?(r.end=i.end,r.estimated||=i.kind==="unknown"):t.push({...i,kind:"rest",estimated:i.kind==="unknown"})}return t}function Ze(e){let t=[],i,r=[];for(let s of e)s.kind==="rest"&&(O(s)>=540||!r.length&&!i)?(r.length&&t.push({start:r[0].start,end:s.start,rest:s,active:r,previous:i}),i=s,r=[]):r.push(s);return r.length&&t.push({start:r[0].start,end:r.at(-1).end,active:r,previous:i}),t}function he(e){return e.active.some(t=>t.crew&&t.kind==="driving")&&!e.active.some(t=>t.kind==="driving"&&!t.crew&&t.end>e.start+60)}function Je(e,t,i,r){let s=[],n=new Map,a=0;for(let o of e){if(o.inTransit)continue;let c=o.active.filter(h=>h.kind==="driving"),d=c.reduce((h,C)=>h+O(C),0),u=i(t(o.start),0),f=n.get(u)??0,p=f<2?600:540;if(d>540&&n.set(u,f+1),d>p&&s.push({rule:"daily_driving",start:t(o.start),end:t(c.at(-1).end),actual:d,limit:p}),o.crossing&&o.crossing.start+660+(O(o.crossing)-o.crossing.restMinutes)<=o.start+1440){a=0;continue}let m=he(o),w=m?1800:1440,_=o.rest?.end??r,v=o.start;if(o.rest||v+w<=r){let h=v+w,C=[...o.active,o.rest].filter(k=>k?.kind==="rest"&&k.end>v&&k.start<h).map(k=>({...k,start:Math.max(k.start,v),end:Math.min(k.end,h)})),b=C.reduce((k,l)=>O(l)>=O(k)?l:k,{start:h,end:h}),I=O(b),U=!m&&C.some(k=>k.end<=b.start&&O(k)>=180),L=m||U||a<3?540:660;I<L&&(h<=r||_<=r||o.rest&&h<=_)&&s.push({rule:"daily_rest",start:t(b.start),end:t(b.end),actual:I+(U?180:0),limit:L+(U?180:0),detail:U?"Includes three hours from the first rest":m?"Estimated crew window":void 0}),!m&&!U&&I<660&&a++}o.rest&&O(o.rest)>=1440&&(a=0)}return s}function ge(e){let t=e.reduce((n,a)=>a.kind==="driving"?n+O(a):n,0),i=0,r=0,s=0;for(let n of e)n.kind==="driving"&&(i+=O(n)),n.kind==="rest"&&(i<=270&&t-i<=270&&(s=Math.max(s,O(n),r+Math.min(30,O(n)))),r=Math.max(r,Math.min(15,O(n))));return s}var ye=e=>Date.parse(e)/6e4,Qe=e=>String(e).padStart(2,"0"),et=e=>Qe(Math.floor(e/60))+":"+Qe(e%60);function Qt(e){let t=new Intl.DateTimeFormat("sv-SE",{timeZone:e,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});return i=>t.format(i*6e4).replace("T"," ")}function Xt(e){let t=[];for(let i of e){let r=ye(i.date);for(let s of i.parts){let n=r+s.start,a=r+s.end,o=t.at(-1);o&&o.end<n&&(o.kind==="unknown"?o.end=n:(o={start:o.end,end:n,kind:"unknown"},t.push(o))),o?.end===n&&o.kind===s.kind&&!!o.crew==!!s.crew?o.end=a:t.push({start:n,end:a,kind:s.kind,crew:s.crew})}}return t}var Xe=e=>e.kind==="driving"||e.kind==="work",A=e=>e.end-e.start;function en(e,t,i,r){let s=[],n=t.at(-1)?.start;for(let{start:a}of e){let o=a+1440;if(o>n)continue;let c=t.filter(p=>p.start<o&&p.end>a),d=c.some(p=>p.kind==="unknown"),u=c.filter(Xe).reduce((p,m)=>p+Math.min(m.end,o)-Math.max(m.start,a),0);if(u<=600)continue;c.some(p=>{if(!Xe(p))return!1;for(let m=Math.max(a,p.start);m<Math.min(p.end,o);m++){let w=i(m).slice(-5),[_,v]=r;if(_<v?w>=_&&w<v:w>=_||w<v)return!0}return!1})&&s.push({rule:"night_work",start:i(a),end:i(o),actual:u,limit:600,detail:d?"Minimum recorded work across a gap":void 0})}return s}function K(e,t){let i=new Date(e.slice(0,10)+"T00:00:00Z");return i.setUTCDate(i.getUTCDate()+(7-i.getUTCDay())%7+t*7),i.toISOString().slice(0,10)+" 23:59"}function tn(e,t,i){let r=[];for(let s of e){let n=s.restMinutes??A(s);if(!(s.kind!=="rest"||n<540))if(n<1440||n>=2700){let a=n>=2700?2700:540,o=0;for(let c of r){if(c.paid)continue;let d=2700-c.actual;a+o+d<=n&&t(s.start+o+d-1)<=c.end&&(o+=d,c.paid=!0)}}else r.push({rule:"weekly_compensation",start:t(s.start),end:K(t(s.end-1),3),actual:n,detail:s.detail,limit:2700})}return r.filter(s=>!s.paid&&s.end<=K(i,0)).map(s=>({...s,provisional:s.end>i}))}function nn(e){let t=0,i=!1,r=!1;for(let s of e.active){if(s.kind==="driving"&&(t+=A(s)),t>270)return!1;s.kind==="availability"&&s.crew&&A(s)>=45?(t=0,i=!1,r=!0):s.kind==="rest"&&(A(s)>=45||i&&A(s)>=30?(t=0,i=!1):t&&A(s)>=15&&(i=!0))}return r}function tt(e,{zone:t="Europe/Riga",from:i,to:r,night:s="00:00-04:00"}={}){let n=Qt(t),a=s.split("-");if(a.length!==2||a[0]===a[1]||a.some(l=>!/^([01]\d|2[0-3]):[0-5]\d$/.test(l)))throw Error("usage");let o=Xt(e.days);if(!o.length)throw Error("No activity");let c=qe(o),d=sn(c,e.ferry??[]),u=Ze(c);for(let l of u){let g=d.find(x=>x.start>=l.start&&x.start<l.end);g&&(l.crossing=g),d.some(x=>l.start>=x.start&&l.end<=x.end)&&(l.inTransit=!0)}let f=pe(t),p=i||n(o[0].start).slice(0,10),m=r?r+" 23:59":n(o.at(-1).end-1),w=l=>l.start>=p&&l.start<=m,_=n(o.at(-1).start),v=_<m?_:m,h=[...en(u.filter(l=>!l.inTransit).flatMap(l=>{let g=[];for(let x=l.start;x<l.end;x+=1440)g.push({start:x});return g}),o,n,a),...Je(u,n,K,o.at(-1).start),...o.filter(l=>l.kind==="unknown"&&A(l)>=7&&l!==o.at(-1)).map(l=>({rule:"incomplete",start:n(l.start),end:n(l.end),actual:A(l)})),...tn(rn(o.slice(0,-1),e.ferry??[],n),n,v)],C=d.map(l=>({rule:"weekly_rest",start:n(l.start),end:n(l.end),actual:l.restMinutes,limit:2700,reason:l.detail})),b=new Map;for(let l of o)if(l.kind==="driving")for(let g=l.start;g<l.end;){let x=f.weekStart(g),S=Math.min(l.end,f.weekStart(x+8*1440));b.set(x,(b.get(x)??0)+S-g),g=S}for(let[l,g]of b){let x=f.weekStart(l-720),S=K(n(l),0);g>3360&&h.push({rule:"weekly_driving",start:n(l),end:S,actual:g,limit:3360});let G=(b.get(x)??0)+g;b.has(x)&&G>5400&&h.push({rule:"two_week_driving",start:n(x),end:S,actual:G,limit:5400})}let I,U=new Set;for(let l of[...c.filter(g=>g.kind==="rest"&&A(g)>=1440),...d].sort((g,x)=>g.start-x.start))I&&l.start<I.end||(I&&l.start-I.end>8640&&(U.add(I.end),h.push({rule:"weekly_late",start:n(l.start),end:n(l.end),actual:l.start-I.end,limit:8640,detail:l.detail})),I=l);for(let l of e.infringements){let g=ye(l.start),x=ye(l.end),S=u.find($=>$.start<=g&&g<$.end),G=S&&he(S),F={rule:l.rule,start:n(g),end:n(x),actual:l.measuredMinutes,limit:l.limitMinutes};if(["daily_driving","weekly_driving","two_week_driving"].includes(l.rule))continue;if(l.rule==="continuous_driving"&&(F.credit=ge(c.filter($=>$.start>=g&&$.end<=x)),G&&x<=S.end&&S.active.some($=>$.kind==="availability"&&$.crew&&A($)>=45&&$.start>=g&&$.end<=x))){let $=[],N=()=>{let Y=$.filter(le=>le.kind==="driving"),Q=Y.reduce((le,st)=>le+A(st),0);Q>270&&h.push({rule:l.rule,start:n(Y[0].start),end:n(Y.at(-1).end),actual:Q,limit:270,credit:ge($),detail:"Assumes a qualifying crew break"}),$=[]};for(let Y of S.active.filter(Q=>Q.start>=g&&Q.end<=x))Y.kind==="availability"&&Y.crew&&A(Y)>=45?N():$.push(Y);N(),C.push({...F,reason:"Verify crew availability as a break"});continue}if(l.rule==="daily_rest"&&S&&S.end<=x&&S.end+l.measuredMinutes===x&&(F.start=n(S.end)),l.rule==="daily_rest_reduced_limit"){let $=u.find(N=>N.end===g);if($){let N=Math.min(x,$.start+1440);N>g&&(F.rule="daily_rest",F.actual=N-g,F.end=n(N))}}let j;if(l.rule==="continuous_driving"&&G&&x<=S.end&&nn(S)&&(j="Possible crew break during availability"),l.rule==="daily_rest"&&G&&S.active.some($=>$.crew&&$.kind==="availability")&&S.end+540<=S.start+1800&&(j="Possible 30-hour crew window"),l.rule==="weekly_rest_reduced_consecutive"&&(j="International exception and return evidence needed"),l.rule==="daily_rest_reduced_limit"&&d.some($=>g>=$.start&&g<=$.end)&&(j="Check interrupted weekly rest"),j)C.push({...F,reason:j});else{if(l.rule==="daily_rest"&&S)continue;if(l.rule==="daily_rest_reduced_limit"&&h.some($=>$.rule==="daily_rest"&&$.start===F.start))continue;if(l.rule==="weekly_rest"&&U.has(g))continue;h.push(F)}}let L=e.checks.entries,k=u.filter(l=>!l.inTransit).map(l=>{if(l.crossing)return{...l,end:l.crossing.lastStart,interrupted:!0};let g=l.active.at(-1);return!l.rest&&g.kind==="rest"&&g===c.at(-1)?{...l,end:g.start,partial:!0}:l}).filter(l=>l.rest||l.partial).filter(l=>!l.active.some(g=>g.estimated&&A(g)>1&&!l.active.some(x=>x.crew))).map(l=>{let g=n(l.start),x=n(l.end),S=L.length>0&&l.start>=L[0].at-60,G=(j,$)=>L.some(N=>N.type===j&&N.country&&!N.country.startsWith("#")&&Math.abs(N.at-$)<=60),F=S?G("begin",l.start)&&G("end",l.end)?"Both nearby":"Check marks":"History unavailable";return{start:g,end:x,marks:F+(l.interrupted?" \xB7 possible crossing":"")+(l.partial?" \xB7 open end":"")+(l.previous?.estimated||l.rest?.estimated?" \xB7 inferred boundary":"")+(l.active.some(j=>j.estimated)?" \xB7 gap retained":"")}}).filter(w);return{zone:t,night:s,rests:c.filter(l=>l.kind==="rest"&&A(l)>=2700).map(l=>({start:n(l.start),end:n(l.end),estimated:l.estimated})).filter(w),first:n(o[0].start),hasGaps:o.some(l=>l.kind==="unknown"),since:p,until:m,observed:_,periods:k,findings:h.filter(w).sort((l,g)=>l.start.localeCompare(g.start)),reviews:C.filter(w)}}function rn(e,t,i){let r=[];for(let o=0;o<e.length;o++){let c=e[o];if(c.kind!=="rest"||A(c)>=1440){r.push(c);continue}let d=o,u=0,f=0,p=A(c),m;for(;u<2&&d+1<e.length;){let w=e[d].end;for(;++d<e.length&&e[d].kind!=="rest";){if(e[d].kind==="unknown"){f=1/0;break}f+=A(e[d])}if(d>=e.length||f>60)break;let _=e[d];if(!t.some(v=>v>=w-5&&v<=_.start+5||Math.abs(v-c.start)<=5))break;if(u++,p+=A(_),p>=1440){p<2700&&(m={...c,end:_.end,restMinutes:p,detail:"Estimated ferry/train rest. Verify crossing and sleeper access."});break}}m?(r.push(m),o=d):r.push(c)}let s=new Set(r.filter(o=>o.kind==="rest"&&A(o)>=2700&&K(i(o.start),0)===K(i(o.end-1),0)).map(o=>K(i(o.start),0))),n=new Map,a=new Set;for(let o of r){let c=o.restMinutes??A(o);if(o.kind!=="rest"||c<1440||c>=2700)continue;let d=K(i(o.start),0);if(d!==K(i(o.end-1),0))continue;if(s.has(d)){a.add(o);continue}let u=n.get(d);u&&(u.restMinutes??A(u))>=c?a.add(o):(u&&a.add(u),n.set(d,o))}return r.filter(o=>!a.has(o))}function sn(e,t){let i=[];for(let r=0;r<e.length;r++){let s=e[r];if(s.kind!=="rest"||s.estimated||A(s)>=1440)continue;let n=r,a=0,o=A(s);for(let c=1;c<=2;c++){for(;++n<e.length&&e[n].kind!=="rest";)a+=A(e[n]);let d=e[n];if(!d||d.estimated||a>60||A(d)>=1440||c===1&&!t.some(u=>Math.abs(u-d.start)<=5))break;o+=A(d),c===2&&o>=2700&&(i.push({...s,end:d.end,lastStart:d.start,restMinutes:o,detail:"Possible regular ferry/train rest. Verify scheduled duration and accommodation."}),r=n)}}return i}var on={daily_driving:"6.1 \xB7 Daily driving exceeded",daily_rest:"Daily rest shortfall",weekly_late:"8.6 \xB7 Weekly rest started late",short_break:"7 \xB7 Short driving break",incomplete:"Incomplete activities",weekly_compensation:"8.6 \xB7 Weekly rest compensation",country:"Missing start or end country",return_home:"Return for weekly rest",night_work:"Night work over 10 hours",continuous_driving:"7 \xB7 Driving without a break"},we=e=>e==null?"\u2014":et(e);function ke(e){return e.length?`<div class="scroll"><table><thead><tr><th>#</th><th>Rule</th><th>From</th><th>To</th><th>Actual</th><th>Limit</th><th>Difference</th><th>Level</th><th>Evidence</th></tr></thead><tbody>${e.map((t,i)=>{let r=t.delta??(t.actual==null||t.limit==null?void 0:Math.abs(t.actual-t.limit)),s=t.status||"Calculated",n=s==="Calculated"?"green":s==="Period only"?"blue":"amber";return`<tr><td>${i+1}</td><td>${T(on[t.rule]||t.label||t.rule.replaceAll("_"," "))}</td><td>${T(t.start)}</td><td>${T(t.end)}</td><td>${we(t.actual)}</td><td>${we(t.limit)}</td><td>${we(r)}</td><td>${T(t.level||"\u2014")}</td><td><b class="${n}">${T(s)}</b>${t.provisional?"<small>Provisional deadline</small>":""}${t.detail?`<small>${T(t.detail)}</small>`:""}</td></tr>`}).join("")}</tbody></table></div>`:"<p>No rows.</p>"}function nt(e,t,i=[]){let r=t?.rows??e.findings,s=o=>r.filter(c=>c.status===o).length,n=s("Unmatched")+s("Unsupported"),a=t?[["CSV rows",r.length],["Calculated",s("Calculated")],["Period only",s("Period only")],["Rest only",s("Rest only")],["CSV only",s("CSV only")],["Gap only",s("Gap only")],["Outside range",s("Outside range")],["Unmatched / unsupported",n],["Extra calculations",t.extra.length]]:[["Calculated",r.length],["Duty periods",e.periods.length],["Context checks",e.reviews.length]];return`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
 <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'">
 <title>Infringement review \xB7 tacho-report</title><style>
 *{box-sizing:border-box}body{margin:0;background:#f3f6fa;color:#172e47;font:14px/1.5 system-ui;font-variant-numeric:tabular-nums}main{max-width:1320px;margin:auto;padding:3vw}
 header{background:#102844;color:white;border-radius:16px;padding:24px}header strong{color:#90e6d7;letter-spacing:2px;font-size:12px}
 h1{margin:6px 0;font-size:28px}h2{font-size:19px;margin-top:24px}
 section{display:flex;flex-wrap:wrap;gap:14px;margin-top:18px;border-top:1px solid #3e526a;padding-top:14px}
 section div{flex:1;min-width:100px;font-size:12px;color:#c5d6e7}section b{display:block;color:white;font-size:24px}
 .scroll{overflow:auto;border-radius:10px;background:white}table{width:100%;border-collapse:collapse;font-size:13px;text-align:left}th,td{padding:10px 9px;border-bottom:1px solid #e6ecf3}th{background:#dfebf7}tr:hover{background:#f2f8ff}td:nth-child(3),td:nth-child(4){white-space:nowrap}small{display:block;font-size:11px;color:#536579}
 .green{color:#007662}.blue{color:#195ebb}.amber{color:#98420b}summary{cursor:pointer;font-weight:bold}details,aside{background:white;padding:16px;border-radius:10px;margin-top:16px}aside{background:#fff0d9}
 @media print{main{padding:0}.scroll{overflow:visible}table{font-size:9px}td,th{padding:4px}tr{break-inside:avoid}header{background:white;color:black}header strong,section b,section div{color:black}}
 </style></head><body><main><header><strong>TACHO-REPORT &nbsp; / &nbsp; LOCAL ANALYSIS</strong><h1>${t?"CSV comparison":"Infringement review"}</h1>
 ${T(e.since)} \u2192 ${T(e.until)} \xB7 ${T(e.zone)}
 <section>${a.map(([o,c])=>`<div>${o}<b>${c}</b></div>`).join("")}</section></header>
 ${i.length?`<aside>${i.map(T).join("<br>")}</aside>`:""}
 ${t?`<p><b class="green">Calculated</b> matches rule, both timestamps, actual, limit and difference. <b class="blue">Period only</b> confirms duty boundaries, not a missing mark. <b>Rest only</b> confirms rest times but cannot establish accommodation. <b class="amber">CSV only</b> needs outside evidence. Gap only confirms the missing interval. Outside range means the row starts outside the card or selected period. Levels come from the export.</p>
 <p>Check that both files belong to the same driver. Times use the selected zone. The comparison does not verify identity, fines, approval or jurisdiction.</p>`:""}
 ${r.some(o=>o.provisional)?"<aside>A compensation deadline extends beyond the available evidence. The shortfall could still be made up.</aside>":""}
 ${e.hasGaps?"<aside>Activity is missing. The review estimates rest boundaries across unknown time. Night totals include only recorded work. Check these intervals against the timeline before relying on any result.</aside>":""}
 <h2>${t?"Infringements in export order":"Card calculations"}</h2>${ke(r)}
 ${t?.extra.length?"<h2>Additional calculations</h2>"+ke(t.extra):""}
 <details><summary>Context checks \xB7 ${e.reviews.length} parser findings</summary><p>Crew availability does not prove a qualifying break. Check crew conditions and international rest arrangements manually.</p>${ke(e.reviews.map(o=>({...o,status:"Review",detail:o.reason})))}</details>
 <details><summary>Duty boundaries and country marks \xB7 ${e.periods.length}</summary><p>Includes availability between rests of at least nine hours. Country lookup uses a one-hour tolerance, not a legal deadline.</p>${e.periods.map(o=>`<div>${T(o.start)} \u2192 ${T(o.end)} \xB7 ${T(o.marks)}</div>`).join("")}</details>
 <p>Last activity transition used for full night windows \xB7 ${T(e.observed)}. Range filters use the start of each finding. Only completed rest blocks are allocated to compensation.</p><p>Indicative only. No certification or legal advice. Night work uses ${T(e.night)} and a full 24-hour window from duty start. When multiple reduced rests fall wholly within a week, the estimate selects the longest. Compensation uses oldest eligible debt first. Check ferry eligibility manually. The card cannot establish employer arrangements or all exceptions.</p>
 </main></body></html>`}var z=e=>document.getElementById(e),ce=z("card"),it=z("result"),J=z("save"),te=z("status"),Z;function de(){Z=null,URL.revokeObjectURL(J.href),J.removeAttribute("href"),it.removeAttribute("srcdoc"),document.body.classList.remove("loaded"),te.textContent="",ce.value=""}function rt(e){let t=e?nt(tt(Z),null,Z.warnings):He(Z);URL.revokeObjectURL(J.href),J.href=URL.createObjectURL(new Blob([t],{type:"text/html;charset=utf-8"})),J.download=e?"review.html":"report.html",it.srcdoc=t,z("switch").textContent=e?"Show timeline":"Review in Riga time",document.body.classList.add("loaded"),te.textContent="Local card \xB7 "+Z.days.length+" days \xB7 "+Z.warnings.length+" warnings. Downloaded HTML contains personal data."}z("choose").onclick=()=>ce.click();z("clear").onclick=de;z("switch").onclick=()=>rt(J.download==="report.html");ce.onchange=async()=>{let e=ce.files[0];if(e){if(de(),!/\.ddd$/i.test(e.name)||!e.size||e.size>5*1024*1024){te.textContent="Choose a non-empty .ddd driver card up to 5 MB.";return}z("choose").disabled=!0,te.textContent="Reading card on this device\u2026";try{if(Z=Be(new Uint8Array(await e.arrayBuffer())),!Z.days.length)throw Error();rt(!1)}catch{de(),te.textContent="No readable driver activity. Check the file or try another card."}finally{z("choose").disabled=!1}}};window.addEventListener("pagehide",de);})();
