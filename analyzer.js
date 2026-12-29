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
(()=>{var ne=e=>Math.floor(Date.parse(e)/6e4),te=e=>e.kind==="driving"||e.kind==="work",ae=e=>e.end-e.start;function Ke(e){let t=[];for(let i of e){let s=ne(i.date);for(let r of i.parts){let n=s+r.start,o=s+r.end,a=t.at(-1);a&&a.end<n&&t.push({kind:"unknown",start:a.end,end:n}),a?.end===n&&a.kind===r.kind?a.end=o:t.push({kind:r.kind,start:n,end:o})}}return t}function Ge(e,t,i){let s=e.findIndex(te);if(s<0)return;let r=e.findLastIndex(te),n=e[s].start,o=e[r].end,a=0,c=0,d=0,u=0,l=!1,m=0,f=0,g=0,v=[];for(let x of e.slice(s,r+1)){let p=ae(x);te(x)&&(a+=p,d<=360&&d+p>360&&v.push(x.start+360-d),d+=p,m=Math.max(m,d)),x.kind==="driving"&&(g=Math.max(g,p),u+=p,f=Math.max(f,u)),x.kind==="rest"&&p>=15&&(c+=p,d=0,p>=45||l&&p>=30?(u=0,l=!1):u>0&&(l=!0))}let b=a>540?45:a>360?30:0;return{start:n,end:o,leftKnown:t,rightKnown:i,work:a,breaks:c,required:b,nonstop:g,longestDrive:f,longestWork:m,overruns:v,shortBreak:t&&i&&c<b}}function Ye(e){let t=[],i=!1,s=[];function r(n){let o=Ge(s,i,n);o&&t.push(o),s=[],i=n}for(let n of Ke(e))n.kind==="unknown"?r(!1):n.kind==="rest"&&ae(n)>=540?r(!0):s.push(n);return r(!1),t}function ce(e,t){let i=(t.places??[]).map(n=>({at:ne(n.time),type:n.entryType.split("_")[0],country:n.country})).filter(n=>Number.isFinite(n.at)).sort((n,o)=>n.at-o.at),s=(t.borderCrossings??[]).map(n=>({at:ne(n.position?.timestamp),from:n.countryLeft,to:n.countryEntered})).filter(n=>Number.isFinite(n.at)),r=Ye(e);for(let n of r)n.begin=[],n.endMarks=[];for(let n of i){if(!["begin","end"].includes(n.type))continue;let o=n.type==="begin"?"start":"end",a,c=1/0;for(let d of r){let u=Math.abs(d[o]-n.at);u<c&&(a=d,c=u)}c<=60&&a[o==="start"?"begin":"endMarks"].push(n)}for(let n of r)for(let[o,a,c]of[["begin",n.leftKnown,n.start],["endMarks",n.rightKnown,n.end]]){let d=n[o],u=new Set(d.map(f=>f.country)),l=d[0]?.country,m=d.length?u.size>1?"Conflicting marks":!l||l.startsWith("#")?"Unknown country":"Recorded":a?i.length?c<i[0].at-60?"History unavailable":"No nearby mark":"No place data":"Partial period";n[o]={marks:d,status:m}}return{rows:r,entries:i,borders:s}}var He={1:"A",2:"AL",3:"AND",4:"ARM",5:"AZ",6:"B",7:"BG",8:"BIH",9:"BY",10:"CH",11:"CY",12:"CZ",13:"D",14:"DK",15:"E",16:"EST",17:"F",18:"FIN",19:"FL",20:"FO",21:"UK",22:"GE",23:"GR",24:"H",25:"HR",26:"I",27:"IRL",28:"IS",29:"KZ",30:"L",31:"LT",32:"LV",33:"M",34:"MC",35:"MD",36:"MK",37:"N",38:"NL",39:"P",40:"PL",41:"RO",42:"RSM",43:"RUS",44:"S",45:"SK",46:"SLO",47:"TM",48:"TR",49:"UA",50:"V",53:"SRB",54:"MNE",56:"KG",253:"EC",254:"WLD"};function de(e){return e===0||e===255?null:He[e]??`#${e.toString(16).padStart(2,"0")}`}var qe={0:"general_event",1:"insertion_of_non_valid_card",2:"card_conflict",3:"time_overlap",4:"driving_without_appropriate_card",5:"card_insertion_while_driving",6:"last_card_session_not_correctly_closed",7:"over_speeding",8:"power_supply_interruption",9:"motion_data_error",10:"vehicle_motion_conflict",11:"time_conflict_gnss_vs_vu",12:"communication_error_remote_communication_facility",13:"absence_of_position_information_from_gnss",14:"communication_error_external_gnss_facility",15:"gnss_anomaly",16:"vu_security_breach",17:"motion_sensor_authentication_failure",18:"tachograph_card_authentication_failure",19:"unauthorised_change_of_motion_sensor",20:"card_data_input_integrity_error",21:"stored_user_data_integrity_error",22:"internal_data_transfer_error",23:"unauthorised_case_opening",24:"hardware_sabotage",25:"tamper_detection_of_gnss",26:"external_gnss_facility_authentication_failure",27:"external_gnss_facility_certificate_expired",28:"inconsistency_between_motion_data_and_activity",32:"sensor_security_breach",33:"sensor_authentication_failure",34:"sensor_stored_data_integrity_error",35:"sensor_internal_data_transfer_error",36:"sensor_unauthorised_case_opening",37:"sensor_hardware_sabotage",48:"recording_equipment_fault",49:"vu_internal_fault",50:"printer_fault",51:"display_fault",52:"downloading_fault",53:"sensor_fault",54:"internal_gnss_receiver_fault",55:"external_gnss_facility_fault",56:"remote_communication_facility_fault",57:"its_interface_fault",58:"internal_sensor_fault",64:"card_fault"};function le(e){return qe[e]??`unknown_0x${e.toString(16).padStart(2,"0")}`}var ue=["rest","availability","work","driving"],Ze=["begin","end","begin_gnss","end_gnss","begin_its","end_its"];function fe(e){return Ze[e]??`unknown_${e}`}var Je={1:"out_of_scope_begin",2:"out_of_scope_end",3:"ferry_train_crossing_begin",4:"ferry_train_crossing_end"};function me(e){return Je[e]??`unknown_${e}`}var F=class extends Error{name="ParseError"},O=class{bytes;offset;constructor(t,i=0){this.bytes=t,this.offset=i}get remaining(){return this.bytes.length-this.offset}take(t){if(this.offset+t>this.bytes.length)throw new F(`Unexpected end of data at offset ${this.offset} (need ${t} bytes)`);let i=this.offset;return this.offset+=t,i}u8(){return this.bytes[this.take(1)]}u16(){let t=this.take(2);return this.bytes[t]<<8|this.bytes[t+1]}u24(){let t=this.take(3);return this.bytes[t]<<16|this.bytes[t+1]<<8|this.bytes[t+2]}u32(){let t=this.take(4);return this.bytes[t]*16777216+(this.bytes[t+1]<<16|this.bytes[t+2]<<8|this.bytes[t+3])}s24(){let t=this.u24();return t&8388608?t-16777216:t}raw(t){let i=this.take(t);return this.bytes.subarray(i,i+t)}skip(t){this.take(t)}time(){let t=this.u32();return t===0||t===4294967295?null:new Date(t*1e3).toISOString().replace(".000Z","Z")}date(){let t=this.raw(4),i=Array.from(t,a=>pe(a)).join("");if(!/^\d{8}$/.test(i))return null;let[s,r,n]=[Number(i.slice(0,4)),Number(i.slice(4,6)),Number(i.slice(6,8))],o=new Date(Date.UTC(s,r-1,n));return r<1||n<1||o.getUTCMonth()!==r-1||o.getUTCDate()!==n?null:`${i.slice(0,4)}-${i.slice(4,6)}-${i.slice(6,8)}`}bcd(t){let i=Array.from(this.raw(t),s=>pe(s)).join("");return/^\d+$/.test(i)?Number(i):null}ia5(t){return he(String.fromCharCode(...this.raw(t)))}text(t){let i=this.u8();return he(Qe(i,this.raw(t)))}nation(){return de(this.u8())}vehicleRegistration(){let t=this.nation(),i=this.text(13);return!i&&!t?null:{nation:t,number:i}}odometer(){return this.u24()}};function pe(e){let t=e>>4,i=e&15;return(t>9?"x":String(t))+(i>9?"x":String(i))}function he(e){return e.replace(/[\s\u0000ÿ]+$/u,"").replace(/^\u0000+/u,"")}var G=new Map;function ge(e){if(!G.has(e))try{G.set(e,new TextDecoder(e))}catch{G.set(e,null)}return G.get(e)}function Qe(e,t){let i="iso-8859-1";e>=1&&e<=16?i=`iso-8859-${e}`:e===80?i="koi8-r":e===85&&(i="koi8-u");let s=ge(i)??ge("iso-8859-1");return s?s.decode(t):String.fromCharCode(...t)}function ye(e){let t=new O(e),i=t.u16(),s=t.u16(),r=e.subarray(4),n=r.length;if(n===0)return[];if(i>=n||s>=n)throw new F(`Activity pointers out of range (oldest ${i}, newest ${s}, size ${n})`);let o=(u,l)=>{let m=new Uint8Array(l);for(let f=0;f<l;f++)m[f]=r[(u+f)%n];return m},a=[],c=i,d=0;for(;;){let u=new O(o(c,4));u.skip(2);let l=u.u16();if(l<12||d+l>n)break;d+=l;let m=new O(o(c,l),4),f=m.time(),g=m.bcd(2),v=m.u16(),b=[];for(;m.remaining>=2;){let x=m.u16();if(x===65535||x===0&&b.length>0)continue;let p=Xe(x,"card");p&&b.push(p)}if(f&&a.push({date:f.slice(0,10),presenceCounter:g,distanceKm:v,changes:b}),c===s)break;c=(c+l)%n}return a}function Xe(e,t){let i=e&2047;if(i>=1440)return null;let s=(e&8192)===0,r=(e&16384)!==0,n={minute:i,time:`${String(Math.floor(i/60)).padStart(2,"0")}:${String(i%60).padStart(2,"0")}`,activity:ue[e>>11&3],slot:e&32768?"co-driver":"driver",crew:r&&(t==="vu"||s),cardInserted:s};return t==="card"&&(n.manual=!s&&r),n}function Y(e){let t=e.changes.filter(s=>Number.isInteger(s.minute)&&s.minute>=0&&s.minute<1440).sort((s,r)=>s.minute-r.minute),i=[];return t.forEach((s,r)=>{let n=t[r+1]?.minute??1440;n>s.minute&&i.push({activity:s.activity,slot:s.slot,cardInserted:s.cardInserted,manual:s.manual??!1,start:s.minute,end:n})}),i}var _={ICC:2,IC:5,APPLICATION_IDENTIFICATION:1281,EVENTS_DATA:1282,FAULTS_DATA:1283,DRIVER_ACTIVITY_DATA:1284,VEHICLES_USED:1285,PLACES:1286,CURRENT_USAGE:1287,CONTROL_ACTIVITY_DATA:1288,CARD_DOWNLOAD:1294,IDENTIFICATION:1312,DRIVING_LICENCE_INFO:1313,SPECIFIC_CONDITIONS:1314,VEHICLE_UNITS_USED:1315,GNSS_PLACES:1316,APPLICATION_IDENTIFICATION_V2:1317,PLACES_AUTHENTICATION:1318,GNSS_PLACES_AUTHENTICATION:1319,BORDER_CROSSINGS:1320,LOAD_UNLOAD_OPERATIONS:1321,LOAD_TYPE_ENTRIES:1328,WORKSHOP_CARD_DOWNLOAD:1289,CALIBRATION:1290,CONTROLLER_ACTIVITY_DATA:1292,COMPANY_ACTIVITY_DATA:1293,CARD_CERTIFICATE:49408,CARD_SIGN_CERTIFICATE:49409,CA_CERTIFICATE:49416,LINK_CERTIFICATE:49417},be={1:"driver",2:"workshop",3:"control",4:"company"};function et(e){let t=new O(e),i=[];for(;t.remaining>0;){if(t.remaining<5)return{files:i,error:`Trailing ${t.remaining} bytes at offset ${t.offset}`};let s=t.offset,r=t.u16(),n=t.u8(),o=t.u16();if(n>3)return{files:i,error:`Invalid file type ${n} for FID 0x${Z(r)} at offset ${s}`};if(o>t.remaining)return{files:i,error:`File 0x${Z(r)} at offset ${s} is truncated (${t.remaining} of ${o} bytes)`};i.push({fid:r,generation:n<2?1:2,signature:n%2===1,data:t.raw(o)})}return{files:i,error:null}}function ke(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),i=t[0]===118&&t[1]===6?t.subarray(2):t;if(i[0]===118)throw new F("This is a vehicle unit download: use parseVehicleUnit");let{files:s,error:r}=et(i),n=r?[r]:[];if(!s.some(l=>l.fid===_.IDENTIFICATION||l.fid===_.APPLICATION_IDENTIFICATION))throw new F(r??"Not a tachograph card file: no identification data");let o=s.find(l=>l.fid===_.APPLICATION_IDENTIFICATION&&!l.signature&&l.data.length>0),a=o&&be[o.data[0]]||"driver",c=we(s.filter(l=>l.generation===1&&!l.signature),1,a,n),d=s.filter(l=>l.generation===2&&!l.signature),u={cardType:a,generation:d.length?2:1,gen1:c,files:s,warnings:n};return d.length&&(u.gen2=we(d,2,a,n),u.gen2Version=d.some(l=>l.fid===_.APPLICATION_IDENTIFICATION_V2)?2:1),u}function we(e,t,i,s){let r={},n=new Set;for(let{fid:o,data:a}of e){if(n.has(o)){s.push(`Gen${t} file 0x${Z(o)} appears more than once: the later copy was ignored`);continue}if(n.add(o),a.length!==0)try{tt(r,o,a,t,i)}catch(c){let d=c instanceof Error?c.message:String(c);s.push(`Gen${t} file 0x${Z(o)} skipped: ${d}`)}}return pt(r,e),r}function tt(e,t,i,s,r){let n=new O(i);switch(t){case _.IDENTIFICATION:e.identification=nt(n,r);break;case _.DRIVING_LICENCE_INFO:e.drivingLicence={issuingAuthority:n.text(35),issuingNation:n.nation(),number:n.ia5(16)};break;case _.CARD_DOWNLOAD:e.lastDownload=n.time();break;case _.EVENTS_DATA:e.events=R(n,24,xe);break;case _.FAULTS_DATA:e.faults=R(n,24,xe);break;case _.DRIVER_ACTIVITY_DATA:e.activity=ye(i);break;case _.VEHICLES_USED:{let o=n.u16();e.vehicles=L(R(n,s===1?31:48,a=>rt(a,s),!0),o);break}case _.PLACES:{let o=s===1?n.u8():n.u16();e.places=L(R(n,s===1?10:21,a=>st(a,s),!0),o);break}case _.CURRENT_USAGE:{let o=n.time(),a=n.vehicleRegistration();e.currentUsage=o||a?{sessionOpenTime:o,vehicle:a}:null;break}case _.CONTROL_ACTIVITY_DATA:e.controlActivity=ct(n);break;case _.SPECIFIC_CONDITIONS:{s===2&&n.skip(2),e.specificConditions=R(n,5,bt).filter(o=>o!==null).sort((o,a)=>(o.time??"").localeCompare(a.time??""));break}case _.VEHICLE_UNITS_USED:{let o=n.u16();e.vehicleUnits=L(R(n,10,at,!0),o);break}case _.GNSS_PLACES:{let o=n.u16();e.gnssPlaces=L(R(n,18,ot,!0),o);break}case _.BORDER_CROSSINGS:{let o=q(n,17);e.borderCrossings=L(R(n,17,dt,!0),o);break}case _.LOAD_UNLOAD_OPERATIONS:{let o=q(n,20);e.loadUnloadOperations=L(R(n,20,ut,!0),o);break}case _.LOAD_TYPE_ENTRIES:{let o=q(n,5);e.loadTypeEntries=L(R(n,5,mt,!0),o);break}case _.WORKSHOP_CARD_DOWNLOAD:r==="workshop"&&(e.calibrationsSinceDownload=n.u16());break;case _.CALIBRATION:e.calibrations=gt(n,s);break;case _.CONTROLLER_ACTIVITY_DATA:{let o=n.u16(),a=s===1?46:47;e.controllerActivities=L(R(n,a,c=>wt(c,s),!0),o);break}case _.COMPANY_ACTIVITY_DATA:{let o=n.u16(),a=s===1?46:47;e.companyActivities=L(R(n,a,c=>vt(c,s),!0),o);break}}}function q(e,t){return(e.remaining-2)%t===0?e.u16():e.u8()}function nt(e,t){let i=e.nation(),s=e.ia5(t==="driver"?14:13),r=e.ia5(t==="driver"?2:3),n={issuingNation:i,cardNumber:s+r,driverId:t==="driver"?s:"",issuingAuthority:e.text(35),issueDate:e.time(),validFrom:e.time(),expiryDate:e.time()};if(t==="driver")return{...n,surname:e.text(35),firstNames:e.text(35),birthDate:e.date(),preferredLanguage:e.ia5(2)};let o=e.text(35),a=e.text(35);return t==="company"?{...n,surname:"",firstNames:"",birthDate:null,preferredLanguage:e.ia5(2),organisationName:o,organisationAddress:a}:{...n,surname:e.text(35),firstNames:e.text(35),birthDate:null,preferredLanguage:e.ia5(2),organisationName:o,organisationAddress:a}}function R(e,t,i,s=!1){let r=[];for(;e.remaining>=t;){let n=new O(e.raw(t)),o=it(n.bytes)?null:i(n);(o!==null||s)&&r.push(o)}return r}function L(e,t){let i=t+1<=e.length?t+1:0;return[...e.slice(i),...e.slice(0,i)].filter(s=>s!==null)}function it(e){return e.every(t=>t===0)||e.every(t=>t===255)}function xe(e){let t=e.u8(),i=e.time(),s=e.time(),r=e.vehicleRegistration();return!i&&!s?null:{type:le(t),typeCode:t,begin:i,end:s,vehicle:r}}function V(e){let t=e.odometer();return t===16777215?null:t}function rt(e,t){let i={odometerBeginKm:V(e),odometerEndKm:V(e),firstUse:e.time(),lastUse:e.time(),registration:e.vehicleRegistration(),vuDataBlockCounter:e.bcd(2)};return t===2&&(i.vin=e.ia5(17)),i.firstUse||i.lastUse?i:null}function ie(e){return{timestamp:e.time(),accuracy:e.u8(),latitude:ve(e.s24()),longitude:ve(e.s24())}}function ve(e){if(e===8388607)return null;let t=Math.abs(e),i=Math.floor(t/1e3),s=t%1e3/10;return Math.sign(e)*Math.round((i+s/60)*1e6)/1e6}function st(e,t){let i={time:e.time(),entryType:fe(e.u8()),country:e.nation(),region:e.u8(),odometerKm:V(e)};return t===2&&(i.gnss=ie(e)),i}function ot(e){let t=e.time(),i=ie(e),s=V(e);return t?{time:t,position:i,odometerKm:s}:null}function at(e){let t=e.time();return t?{time:t,manufacturerCode:e.u8(),deviceId:e.u8(),softwareVersion:e.ia5(4)}:null}function ct(e){let t=e.u8(),i=e.time();e.skip(1);let s=e.nation(),r=e.ia5(16),n=e.vehicleRegistration(),o=e.time(),a=e.time();return i?{type:Ie(t),time:i,controlCardNumber:s?`${s} ${r}`:r,vehicle:n,downloadPeriodBegin:o,downloadPeriodEnd:a}:null}function _e(e){let t=ie(e);return t.authenticated=$e(e.u8()),t}function $e(e){return e===1?!0:e===0?!1:null}function dt(e){let t=e.nation(),i=e.nation(),s=_e(e);return{countryLeft:t,countryEntered:i,position:s,odometerKm:V(e)}}var lt=["unknown_0","load","unload","load_unload"];function ut(e){let t=e.time(),i=e.u8(),s=_e(e),r=i>=1&&i<=3?lt[i]:`unknown_${i}`;return{time:t,operation:r,position:s,odometerKm:V(e)}}var ft=["not_defined","goods","passengers"];function mt(e){let t=e.time(),i=e.u8();return{time:t,loadType:ft[i]??`unknown_${i}`}}function pt(e,t){let i=n=>{let o=new Map,a=t.find(d=>d.fid===n);if(!a||a.data.length<2)return o;let c=new O(a.data);for(q(c,5);c.remaining>=5;){let d=c.time(),u=$e(c.u8());d&&o.set(d,u)}return o},s=i(_.PLACES_AUTHENTICATION);for(let n of e.places??[])n.gnss&&n.time&&s.has(n.time)&&(n.gnss.authenticated=s.get(n.time));let r=i(_.GNSS_PLACES_AUTHENTICATION);for(let n of e.gnssPlaces??[])n.time&&r.has(n.time)&&(n.position.authenticated=r.get(n.time))}var ht={0:"reserved",1:"activation",2:"first_installation",3:"installation",4:"periodic_inspection",5:"vrn_entry_by_company",6:"time_adjustment_without_calibration"};function gt(e,t){e.skip(2);let i=e.u8(),s=t===1?[105]:[177,183,105],r=s.find(n=>e.remaining%n===0)??s[0];return L(R(e,r,n=>yt(n,r>105)),i)}function yt(e,t){let i=e.u8(),s={purpose:ht[i]??`unknown_${i}`,vin:e.ia5(17),vehicle:e.vehicleRegistration(),wConstant:e.u16(),kConstant:e.u16(),tyreCircumferenceMm:Math.round(e.u16()/8),tyreSize:e.ia5(15),authorisedSpeedKmh:e.u8(),oldOdometerKm:V(e),newOdometerKm:V(e),oldTime:e.time(),newTime:e.time(),nextCalibrationDate:e.time(),vuPartNumber:e.ia5(16),vuSerialNumber:H(e),sensorSerialNumber:H(e)};return t&&(s.gnssSerialNumber=H(e),s.remoteCommunicationSerialNumber=H(e)),s.newTime||s.vin?s:null}function H(e){let t=e.raw(8);if(t.every(r=>r===0||r===255))return"";let i=(t[0]<<24>>>0)+(t[1]<<16)+(t[2]<<8)+t[3],s=Array.from(t.subarray(4,6),r=>r.toString(16).padStart(2,"0")).join("");return`${i}-${s}-${t[6].toString(16).padStart(2,"0")}${t[7].toString(16).padStart(2,"0")}`}function Ce(e,t){let i=e.u8(),s=e.nation(),r=e.ia5(16),n=t===2?e.u8():void 0;if(!r&&!s)return null;let o={cardType:be[i]??null,nation:s,number:r};return n!==void 0&&(o.generation=n),o}function Ie(e){return{cardDownload:(e&128)!==0,vuDownload:(e&64)!==0,printing:(e&32)!==0,display:(e&16)!==0,calibrationCheck:(e&8)!==0}}function wt(e,t){let i=e.u8(),s=e.time(),r=Ce(e,t),n=e.vehicleRegistration(),o=e.time(),a=e.time();return s?{type:Ie(i),time:s,controlledCard:r,vehicle:n,downloadPeriodBegin:o,downloadPeriodEnd:a}:null}var xt=["unknown_0","card_download","vu_download","vu_lock_in","vu_lock_out"];function vt(e,t){let i=e.u8(),s=e.time(),r=Ce(e,t),n=e.vehicleRegistration(),o=e.time(),a=e.time();return s?{type:i>=1&&i<=4?xt[i]:`unknown_${i}`,time:s,card:r,vehicle:n,downloadPeriodBegin:o,downloadPeriodEnd:a}:null}function bt(e){let t=e.time(),i=e.u8();return!t&&i===0?null:{time:t,type:me(i)}}function Z(e){return e.toString(16).padStart(4,"0")}var h={breakFull:45,breakFirst:15,breakSecond:30,continuousDriving:270,dailyDriving:540,extendedDailyDriving:600,weeklyDriving:3360,twoWeekDriving:5400,regularDailyRest:660,reducedDailyRest:540,splitFirstRest:180,weeklyRestReduced:1440,weeklyRestRegular:2700,weeklyRestWindow:6*1440,day:1440,week:7*1440};function De(e,t={}){let i=$t(t.timeZone??"UTC"),s=kt(e),r=s[0],n=s.at(-1),o={periodStart:r?C(r.start):null,periodEnd:n?C(n.end):null,infringements:[],days:[],weeks:[],dailyRests:[],weeklyRests:[],remainingToday:h.extendedDailyDriving,remainingThisWeek:h.weeklyDriving};if(!r||!n)return o;let a=n.end,c=o.infringements,d=_t(s),u=d.filter(y=>y.kind!=="rest"),l=u.filter(y=>y.kind==="driving"),m=d.filter(y=>y.kind==="rest"),{dayTotals:f,weekTotals:g}=It(s,i);o.days=[...f].sort((y,$)=>y[0]-$[0]).map(([y,$])=>({date:i.dateKey(y),...$})),o.weeks=[...g].sort((y,$)=>y[0]-$[0]).map(([y,$])=>({weekStart:i.dateKey(y),weekEnd:i.dateKey(y+6*h.day+720),...$})),Tt(d,c);let v=u[0];v&&(o.remainingToday=Dt(u,l,m,a,i,o),At(m,v.start,a,o)),St(g,c);let b=i.weekStart(a-1),x=g.get(b)?.driving??0,p=g.get(i.weekStart(b-720))?.driving??0;return o.remainingThisWeek=Math.max(0,Math.min(h.weeklyDriving-x,h.twoWeekDriving-x-p)),c.sort((y,$)=>y.start.localeCompare($.start)||y.rule.localeCompare($.rule)),o}function kt(e){let t=e.map(n=>({day:n,base:Date.parse(`${n.date}T00:00:00Z`)/6e4})).filter(n=>Number.isFinite(n.base)).sort((n,o)=>n.base-o.base),i=[],s=n=>{if(n.end<=n.start)return;let o=i.at(-1);o&&o.end===n.start&&o.kind===n.kind&&o.crew===n.crew&&o.phantom===n.phantom?o.end=n.end:i.push(n)},r=null;for(let{day:n,base:o}of t){if(r!==null&&o<r)continue;r!==null&&o>r&&s({start:r,end:o,kind:"unknown",crew:!1,phantom:!0});let a=0;for(let c of Y(n)){s({start:o+a,end:o+c.start,kind:"unknown",crew:!1,phantom:!1});let d=n.changes.filter(u=>u.minute===c.start).at(-1);s({start:o+c.start,end:o+c.end,kind:c.cardInserted||c.manual?c.activity:"unknown",crew:d?.crew??!1,phantom:!1}),a=c.end}s({start:o+a,end:o+h.day,kind:"unknown",crew:!1,phantom:!1}),r=o+h.day}return i}function _t(e){let t=[];for(let i of e){let s=i.kind==="unknown"?"rest":i.kind,r=t.at(-1);r&&r.end===i.start&&r.kind===s&&(s==="rest"||r.crew===i.crew)?r.end=i.end:t.push({start:i.start,end:i.end,kind:s,crew:s==="rest"?!1:i.crew})}return t}function $t(e){let t=e==="UTC"?null:new Intl.DateTimeFormat("en-US",{timeZone:e,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric"}),i=a=>{if(!t)return 0;let c={};for(let d of t.formatToParts(new Date(a*6e4)))c[d.type]=Number(d.value);return Date.UTC(c.year,c.month-1,c.day,c.hour,c.minute)/6e4-a},s=a=>Math.floor((a+i(a))/h.day),r=a=>{let c=a*h.day,d=c-i(c-i(c));if(s(d)>=a&&s(d-1)<a)return d;let u=c-h.day,l=c+h.day;for(;l-u>1;){let m=Math.floor((u+l)/2);s(m)>=a?l=m:u=m}return l};return{dayStart:a=>r(s(a)),nextDay:a=>{for(let c=s(a)+1;;c++){let d=r(c);if(d>a)return d}},weekStart:a=>{let c=s(a);return r(c-((c+3)%7+7)%7)},dateKey:a=>new Date((a+i(a))*6e4).toISOString().slice(0,10)}}function Ct(){return{driving:0,work:0,availability:0,rest:0,unknown:0}}function It(e,t){let i=new Map,s=new Map,r=(n,o)=>{let a=n.get(o);return a||n.set(o,a=Ct()),a};for(let n of e)if(!n.phantom)for(let o=n.start;o<n.end;){let a=Math.min(n.end,t.nextDay(o));r(i,t.dayStart(o))[n.kind]+=a-o,r(s,t.weekStart(o))[n.kind]+=a-o,o=a}return{dayTotals:i,weekTotals:s}}function Tt(e,t){let i=0,s=!1,r=0,n=0,o=()=>{if(i>h.continuousDriving){let a=i-h.continuousDriving;t.push({rule:"continuous_driving",severity:B(a,30,90),start:C(r),end:C(n),measuredMinutes:i,limitMinutes:h.continuousDriving,message:`Driving of ${P(i)} without a qualifying break (limit ${P(h.continuousDriving)}; break 45 min, or 15 min followed by 30 min)`})}i=0,s=!1};for(let a of e){let c=a.end-a.start;a.kind==="driving"?(i===0&&(r=a.start),i+=c,n=a.end):a.kind==="rest"&&(c>=h.breakFull||s&&c>=h.breakSecond?o():i>0&&c>=h.breakFirst&&(s=!0))}o()}function Dt(e,t,i,s,r,n){let o=n.infringements,c=e[0].start,d=0,u=new Map;for(;;){let l=e.filter(w=>w.start>=c&&w.start<c+1800),m=l.some(w=>w.crew)&&l.every(w=>w.crew||w.start<c+60),f=c+(m?1800:h.day),g=i.filter(w=>w.end>c&&w.start<f),v=w=>Math.min(w.end,f)-Math.max(w.start,c),b;for(let[w,A]of g.entries()){let I=v(A),T;if(I>=h.regularDailyRest?T="regular":m&&I>=h.reducedDailyRest?T="crew":I>=h.reducedDailyRest&&(T=g.slice(0,w).some(We=>v(We)>=h.splitFirstRest)?"split":"reduced"),T){b={run:A,kind:T};break}}let x,p=!1;if(b){x=b.run.end;let w=Math.max(b.run.start,c);n.dailyRests.push({start:C(w),end:C(x),minutes:x-w,kind:b.kind}),x-w>=h.weeklyRestReduced?d=0:b.kind==="reduced"&&++d>3&&o.push({rule:"daily_rest_reduced_limit",severity:"minor",start:C(w),end:C(x),measuredMinutes:x-w,limitMinutes:h.regularDailyRest,message:`Fourth reduced daily rest (${P(x-w)}) between two weekly rests; at most three are allowed`})}else if(s<f)x=s,p=!0;else{let w=i.find(T=>T.end>c&&T.end-Math.max(T.start,c)>=h.reducedDailyRest);x=w?w.end:s,p=!w;let A=Math.max(0,...g.map(v)),I=h.reducedDailyRest-A;o.push({rule:"daily_rest",severity:B(I,60,120),start:C(c),end:C(f),measuredMinutes:A,limitMinutes:h.reducedDailyRest,message:`No daily rest completed within ${m?"30h (multi-manning, 9h required)":"24h (11h, 3h + 9h split, or 9h reduced)"}; longest rest in the period ${P(A)}`})}let y=0;for(let w of t)y+=Math.max(0,Math.min(w.end,x)-Math.max(w.start,c));let $=r.weekStart(c),D=u.get($)??0,M=D<2?h.extendedDailyDriving:h.dailyDriving;if(y>M&&o.push({rule:"daily_driving",severity:B(y-M,120,270),start:C(c),end:C(x),measuredMinutes:y,limitMinutes:M,message:M===h.extendedDailyDriving?`Daily driving ${P(y)} exceeds the 10h maximum`:`Daily driving ${P(y)} exceeds 9h and the 10h extension was already used twice in the week of ${r.dateKey($)}`}),p)return Math.max(0,M-y);y>h.dailyDriving&&u.set($,D+1),c=x}}function At(e,t,i,s){let r=t,n=!1;for(;;){let o=r+h.weeklyRestWindow,a=e.filter(l=>l.start>=r&&l.start<=o),c=a.find(l=>l.end-l.start>=h.weeklyRestReduced);if(c){let l=c.end-c.start,m=l<h.weeklyRestRegular;s.weeklyRests.push({start:C(c.start),end:C(c.end),minutes:l,kind:m?"reduced":"regular"}),m&&n&&s.infringements.push({rule:"weekly_rest_reduced_consecutive",severity:"minor",start:C(c.start),end:C(c.end),measuredMinutes:l,limitMinutes:h.weeklyRestRegular,message:`Second reduced weekly rest (${P(l)}) in a row; one of two consecutive weekly rests must be a regular 45h rest`}),n=m,r=c.end;continue}if(i<=o||a.some(l=>l.end>=i))return;let d=Math.max(0,...a.map(l=>l.end-l.start));s.infringements.push({rule:"weekly_rest",severity:B(h.weeklyRestReduced-d,240,480),start:C(r),end:C(o),measuredMinutes:d,limitMinutes:h.weeklyRestReduced,message:`No weekly rest of at least 24h started within 6 x 24h of the previous weekly rest; longest rest ${P(d)}`});let u=e.find(l=>l.start>o&&l.end-l.start>=h.weeklyRestReduced);r=u?u.end:o,n=!1}}function St(e,t){let i=[...e.keys()].sort((s,r)=>s-r);for(let[s,r]of i.entries()){let n=e.get(r).driving,o=r+h.week;n>h.weeklyDriving&&t.push({rule:"weekly_driving",severity:Te(n,h.weeklyDriving),start:C(r),end:C(o),measuredMinutes:n,limitMinutes:h.weeklyDriving,message:`Weekly driving ${P(n)} exceeds 56h`});let a=i[s-1];if(a!==void 0&&Math.abs(r-a-h.week)<=60){let c=n+e.get(a).driving;c>h.twoWeekDriving&&t.push({rule:"two_week_driving",severity:Te(c,h.twoWeekDriving),start:C(a),end:C(o),measuredMinutes:c,limitMinutes:h.twoWeekDriving,message:`Driving ${P(c)} in two consecutive weeks exceeds 90h`})}}}function B(e,t,i){return e>=i?"very_serious":e>=t?"serious":"minor"}function Te(e,t){return B((e-t)/t*100,10,25)}function C(e){return new Date(e*6e4).toISOString().replace(".000Z","Z")}function P(e){return`${Math.floor(e/60)}h${String(e%60).padStart(2,"0")}`}var Ae=["driving","work","availability","rest","unknown"];function Rt(e){let t=[],i=new Map(e.changes.map(r=>[r.minute,r.crew])),s=0;for(let{start:r,end:n,cardInserted:o,manual:a,activity:c}of Y(e))s<r&&t.push({start:s,end:r,kind:"unknown"}),t.push({start:r,end:n,crew:(c==="driving"||c==="availability")&&!!i.get(r),kind:o||a?c:"unknown"}),s=n;return s<1440&&t.push({start:s,end:1440,kind:"unknown"}),t}function Se(e,{trimOpen:t=!0}={}){let i=ke(e);if(i.cardType!=="driver")throw new Error("Unsupported card");let s=i.gen2??i.gen1,r=s.identification??i.gen1.identification,n=[r?.firstNames,r?.surname].filter(Boolean).join(" "),o=r?.expiryDate?.slice(0,10),a=[...i.warnings],c=s.activity??[];if(t&&c.length){let f=c.reduce((g,v)=>v.date>g?v.date:g,"");c=c.map(g=>{if(g.date!==f)return g;let v=g.changes.reduce((b,x)=>!b||x.minute>=b.minute?x:b,null);return v?.activity!=="driving"||!(v.cardInserted||v.manual)?g:(a.push("Final driving entry has no recorded end. Time from that entry to midnight is unknown."),{...g,changes:g.changes.map(b=>b===v?{...b,cardInserted:!1,manual:!1,crew:!1}:b)})})}let{days:d,infringements:u}=De(c);(!n||!o)&&a.push("Driver identification or expiry is incomplete."),d.length||a.push("No readable activity days. Driving times cannot be assessed.");let l=new Map;for(let f of c)l.has(f.date)?a.push("Duplicate day ignored: "+f.date):l.set(f.date,f);let m;for(let f of d){let g=Date.parse(f.date)/6e4;m&&g-m>1440&&a.push("Missing days before "+f.date+". Gaps may affect checks."),m=g,f.parts=Rt(l.get(f.date)),f.flags=[],u.forEach(({start:v,end:b},x)=>{let p=Date.parse(v)/6e4-g,y=Date.parse(b)/6e4-g;p<1440&&y>0&&f.flags.push({index:x,start:Math.max(0,p),end:Math.min(1440,y)})})}return{name:n,expiry:o,warnings:a,days:d,infringements:u,checks:ce(d,s),ferry:(s.specificConditions??[]).filter(f=>f.type==="ferry_train_crossing_begin"&&f.time).map(f=>Math.floor(Date.parse(f.time)/6e4))}}var Re=`* {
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
`;var Et={continuous_driving:"7",daily_driving:"6(1)",weekly_driving:"6(2)",two_week_driving:"6(3)",daily_rest:"8(2), 8(5)",daily_rest_reduced_limit:"8(4)",weekly_rest:"8(6)",weekly_rest_reduced_consecutive:"8(6)"},k=e=>String(e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Ne=e=>String(e).padStart(2,"0"),N=e=>Ne(Math.floor(e/60))+":"+Ne(e%60),Ee=e=>k(e.slice(0,16).replace("T"," ")),J=e=>e[0].toUpperCase()+e.slice(1).replaceAll("_"," ");function Mt(e,t){let i=e.parts.map(({start:r,end:n,kind:o})=>`<rect class="${o}" x="${r}" width="${n-r}" height="28"><title>${J(o)} \xB7 ${N(r)}\u2013${N(n)}</title></rect>`),s=e.flags.map(({index:r,start:n,end:o})=>`<a href="#flag-${r}"><rect fill="#ce3449" x="${n}" y="31" width="${Math.max(1,o-n)}" height="6"><title>Infringement #${r+1}</title></rect></a>`);return`<article id="d${e.date}"><div class="row"><strong>${e.date}</strong>
    ${t.map(({index:r,alert:n})=>`<a class="${n?"":"jump"}" href="#period-${r}">${n?"Review":"Period"} ${r+1}</a>`).join("")}
    ${e.flags.map(({index:r})=>`<a href="#flag-${r}">#${r+1}</a>`).join(" ")}
    <div class="totals">${Ae.map(r=>`<span><i class="${r}"></i>${J(r)} <b>${N(e[r])}</b></span>`).join("")}</div></div>
    <svg role="img" aria-label="Activity for ${e.date} UTC" viewBox="0 0 1440 38" preserveAspectRatio="none">${i.join("")}${s.join("")}</svg>
    <div class="axis">${["00","04","08","12","16","20","24"].map(r=>`<span>${r}</span>`).join("")}</div></article>`}function Ot(e,t,i){let s=i?`<a href="#d${i}">#${t+1}</a>`:`#${t+1}`;return`<article id="flag-${t}"><div class="row">${s}<strong>${k(J(e.rule))}</strong>
    <span>Art. ${Et[e.rule]??"\u2014"}</span><div class="totals">Limit <b>${N(e.limitMinutes)}</b> Actual <b>${N(e.measuredMinutes)}</b></div></div>
    <p>${Ee(e.start)} \u2013 ${Ee(e.end)} UTC \xB7 ${k(e.message)}</p></article>`}var E=e=>new Date(e*6e4).toISOString().slice(0,16).replace("T"," "),W=e=>["No nearby mark","Unknown country","Conflicting marks"].includes(e);function Me({marks:e,status:t}){let i=e.map(s=>`${k(s.country||"?")} \xB7 ${E(s.at).slice(11)}`).join(", ");return`<span class="${W(t)?"review":""}">${t==="Recorded"?"":t+" "}${i}</span>`}function Lt(e,t){let{start:i,end:s,leftKnown:r,rightKnown:n,begin:o,endMarks:a,overruns:c,shortBreak:d,work:u,breaks:l,required:m,longestDrive:f,longestWork:g,nonstop:v}=e,b=!r||!n;return`<article id="period-${t}">
  <div class="row"><a class="jump" href="#d${E(i).slice(0,10)}">${E(i)} \u2192 ${E(s).slice(0,10)===E(i).slice(0,10)?E(s).slice(11):E(s)}</a>
  ${b?"<b>Partial period</b>":""}
  <div class="totals">Start ${Me(o)} &nbsp; End ${Me(a)}</div></div>
  <div class="stats">
  <span>Nonstop drive<b>${N(v)}</b></span>
  <span>Driving / 04:30<b class="${f>270?"review":""}">${N(f)}</b></span>
  <span>Work / 06:00<b class="${c.length?"review":""}">${N(g)}</b></span>
  <span>Total work<b>${N(u)}</b></span>
  <span>Breaks / minimum<b class="${d?"review":""}">${N(l)} / ${b?"\u2014":N(m)}</b></span></div>
  ${c.map(x=>`<p class="review">Work continued beyond six hours at <a href="#d${E(x).slice(0,10)}">${E(x)} UTC</a>.</p>`).join("")}
  ${d?`<p class="review">Qualifying breaks short by ${N(m-l)}.</p>`:""}
  ${f>270?'<p class="review">Driving exceeded 04:30 without a qualifying break.</p>':""}</article>`}function Pt({rows:e,entries:t,borders:i}){let s=e.filter(c=>W(c.begin.status)||W(c.endMarks.status)),r=e.filter(c=>c.overruns.length||c.shortBreak),n=e.filter(c=>c.longestDrive>270),o=e.flatMap((c,d)=>{let u=[];return n.includes(c)&&u.push("driving"),r.includes(c)&&u.push("working time"),s.includes(c)&&u.push("country marks"),u.length?[`<div><a href="#period-${d}">${E(c.start)}</a> \xB7 ${u.join(", ")}</div>`]:[]}),a=[...t.map(c=>[c.at,`${k(J(c.type))} \xB7 ${k(c.country||"?")}`]),...i.map(c=>[c.at,`Border \xB7 ${k(c.from||"?")} \u2192 ${k(c.to||"?")}`])].sort((c,d)=>c[0]-d[0]);return`<nav><a href="#activity">Daily activity</a><a href="#checks">Work periods (${e.length})</a><a href="#findings">Infringements</a></nav>
  <p>Periods to review \xB7 ${n.length} driving \xB7 ${r.length} working time \xB7 ${s.length} country marks. ${t.length?"":"No dated country marks available."}</p>
  ${o.length?`<details><summary>Jump to a flagged period \xB7 ${o.length}</summary>${o.join("")}</details>`:""}
  <details><summary>Country log \xB7 ${t.length} marks \xB7 ${i.length} recorded crossings</summary>
  <p>UTC \xB7 Regulation 165/2014, Art. 34(7). Crossings are separate from start and end marks. Missing events cannot establish whether a border was crossed.</p>
  ${a.map(([c,d])=>`<div>${E(c)} &nbsp; ${d}</div>`).join("")}</details>`}function Oe({name:e,expiry:t,warnings:i,days:s,infringements:r,checks:n}){let o=[["Recorded days",s.length],["Driving",N(s.reduce((d,u)=>d+u.driving,0))],["Infringements",r.length],["Card expires",t||"Unknown"]],a=new Map;n.rows.forEach((d,u)=>{let l=d.longestDrive>270||d.overruns.length||d.shortBreak||W(d.begin.status)||W(d.endMarks.status);for(let m=Math.floor(d.start/1440)*1440;m<d.end;m+=1440){let f=E(m).slice(0,10);a.has(f)||a.set(f,[]),a.get(f).push({index:u,alert:l})}});let c=new Map;for(let d of s)for(let{index:u}of d.flags)c.has(u)||c.set(u,d.date);return`<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Driver activity \xB7 tacho-report</title><style>${Re}</style></head>
<body><main><header><div class="row"><small>\u25C9 &nbsp; TACHO-REPORT</small><small>DRIVER CARD &nbsp; / &nbsp; UTC</small></div>
<h1>${k(e||"Unknown driver")}</h1>
<div class="metrics">${o.map(([d,u])=>`<div>${d}<strong>${k(u)}</strong></div>`).join("")}</div></header>
${i.length?`<aside><strong>Potentially incomplete data</strong><ul>${i.map(d=>`<li>${k(d)}</li>`).join("")}</ul></aside>`:""}
<p>Indicative only. No certification or legal advice. Card signatures and completeness are unverified.</p>
${Pt(n)}
<h2 id="activity">Daily activity</h2>${s.map(d=>Mt(d,a.get(d.date)??[])).join("")}
<h2 id="checks">Work periods</h2>
<p>Longest runs per estimated period. Driving resets after 45 minutes or 15 then 30. Work includes driving and resets after 15 minutes of rest. Availability pauses both counters. Directive 2002/15/EC, Art. 5.</p>
<p>Country marks within \xB160 minutes of first and last work are shown for review. This matching window is an estimate. Gaps split periods. These checks are separate from the parser\u2019s findings.</p>
${n.rows.map(Lt).join("")||"<p>No recorded work.</p>"}
<h2 id="findings">Infringements \xB7 ${r.length}</h2>
${r.map((d,u)=>Ot(d,u,c.get(u))).join("")||"<p>No findings returned. This does not establish compliance.</p>"}
<footer>Regulation (EC) 561/2006 \xB7 Durations in hours:minutes. Red lines show flagged periods.
Unknown time may count as rest in checks. Review gaps, ferry or train interruptions, weekly rest compensation,
international exceptions and other derogations manually. This report contains personal data.</footer>
</main></body></html>`}var re=e=>Date.parse(e)/6e4,Le=e=>String(e).padStart(2,"0"),Fe=e=>Le(Math.floor(e/60))+":"+Le(e%60);function Ut(e){let t=new Intl.DateTimeFormat("sv-SE",{timeZone:e,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});return i=>t.format(i*6e4).replace("T"," ")}function Ft(e){let t=[];for(let i of e){let s=re(i.date);for(let r of i.parts){let n=s+r.start,o=s+r.end,a=t.at(-1);a&&a.end<n&&t.push({start:a.end,end:n,kind:"unknown"}),a?.end===n&&a.kind===r.kind&&a.crew===r.crew?a.end=o:t.push({start:n,end:o,kind:r.kind,crew:r.crew})}}return t}var Pe=e=>e.kind==="driving"||e.kind==="work",S=e=>e.end-e.start;function Ue(e,t=0){let i=[],s,r=[];for(let n of e){if(n.kind==="unknown"&&S(n)>t){s=null,r=[];continue}n.kind==="rest"&&S(n)>=540?(s&&r.length&&i.push({start:s.end,end:n.start,rest:n,active:r}),s=n,r=[]):r.push(n)}return i}function Vt(e,t,i,s){let r=[],n=t.at(-1)?.start;for(let{start:o}of e){let a=o+1440;if(a>n)continue;let c=t.filter(l=>l.start<a&&l.end>o);if(c.some(l=>l.kind==="unknown"))continue;let d=c.filter(Pe).reduce((l,m)=>l+Math.min(m.end,a)-Math.max(m.start,o),0);if(d<=600)continue;c.some(l=>{if(!Pe(l))return!1;for(let m=Math.max(o,l.start);m<Math.min(l.end,a);m++){let f=i(m).slice(-5),[g,v]=s;if(g<v?f>=g&&f<v:f>=g||f<v)return!0}return!1})&&r.push({rule:"night_work",start:i(o),end:i(a),actual:d,limit:600})}return r}function Q(e,t){let i=new Date(e.slice(0,10)+"T00:00:00Z");return i.setUTCDate(i.getUTCDate()+(7-i.getUTCDay())%7+t*7),i.toISOString().slice(0,10)+" 23:59"}function jt(e,t,i){let s=[];for(let r of e){let n=r.restMinutes??S(r);if(!(r.kind!=="rest"||n<540))if(n<1440||n>=2700){let o=n>=2700?2700:540,a=0;for(let c of s){if(c.paid)continue;let d=2700-c.actual;o+a+d<=n&&t(r.start+a+d-1)<=c.end&&(a+=d,c.paid=!0)}}else s.push({rule:"weekly_compensation",start:t(r.start),end:Q(t(r.end-1),3),actual:n,detail:r.detail,limit:2700})}return s.filter(r=>!r.paid&&r.end<=Q(i,0)).map(r=>({...r,provisional:r.end>i}))}function zt(e){let t=0,i=!1,s=!1;for(let r of e.active){if(r.kind==="driving"&&(t+=S(r)),t>270)return!1;r.kind==="availability"&&r.crew&&S(r)>=45?(t=0,i=!1,s=!0):r.kind==="rest"&&(S(r)>=45||i&&S(r)>=30?(t=0,i=!1):t&&S(r)>=15&&(i=!0))}return s}function Ve(e,{zone:t="Europe/Riga",from:i,to:s,night:r="00:00-04:00"}={}){let n=Ut(t),o=r.split("-");if(o.length!==2||o[0]===o[1]||o.some(p=>!/^([01]\d|2[0-3]):[0-5]\d$/.test(p)))throw Error("usage");let a=Ft(e.days);if(!a.length)throw Error("No activity");let c=Ue(a),d=i||n(a[0].start).slice(0,10),u=s?s+" 23:59":n(a.at(-1).end-1),l=p=>p.start>=d&&p.start<=u,m=n(a.at(-1).start),f=m<u?m:u,g=[...Vt(c,a,n,o),...jt(Bt(a.slice(0,-1),e.ferry??[],n),n,f)],v=[];for(let p of e.infringements){let y=re(p.start),$=re(p.end),D=c.find(I=>I.start<=y&&y<I.end),M=D&&!D.active.some(I=>I.kind==="driving"&&!I.crew&&I.end>D.start+60),w={rule:p.rule,start:n(y),end:n($),actual:p.measuredMinutes,limit:p.limitMinutes};if(p.rule==="daily_driving"&&D&&(w.end=n(D.end)),p.rule==="daily_rest"&&D&&D.end<=$&&D.end+p.measuredMinutes===$&&(w.start=n(D.end)),p.rule==="daily_rest_reduced_limit"){let I=c.find(T=>T.end===y);if(I){let T=Math.min($,I.start+1440);T>y&&(w.rule="daily_rest",w.actual=T-y,w.end=n(T))}}let A;p.rule==="continuous_driving"&&M&&$<=D.end&&zt(D)&&(A="Possible crew break during availability"),p.rule==="daily_rest"&&M&&D.active.some(I=>I.crew&&I.kind==="availability")&&D.end+540<=D.start+1800&&(A="Possible 30-hour crew window"),p.rule==="weekly_rest_reduced_consecutive"&&(A="International exception and return evidence needed"),A?v.push({...w,reason:A}):g.push(w)}let b=e.checks.entries,x=Ue(a,1).map(p=>{let y=n(p.start),$=n(p.end),D=b.length>0&&p.start>=b[0].at-60,M=(A,I)=>b.some(T=>T.type===A&&T.country&&!T.country.startsWith("#")&&Math.abs(T.at-I)<=60),w=D?M("begin",p.start)&&M("end",p.end)?"Both nearby":"Check marks":"History unavailable";return{start:y,end:$,marks:w+(p.active.some(A=>A.kind==="unknown")?" \xB7 one-minute gap retained":"")}}).filter(l);return{zone:t,night:r,rests:a.filter(p=>p.kind==="rest"&&S(p)>=2700).map(p=>({start:n(p.start),end:n(p.end)})).filter(l),since:d,until:u,observed:m,periods:x,findings:g.filter(l).sort((p,y)=>p.start.localeCompare(y.start)),reviews:v.filter(l)}}function Bt(e,t,i){let s=[];for(let o=0;o<e.length;o++){let a=e[o];if(a.kind!=="rest"||S(a)>=1440){s.push(a);continue}let c=o,d=0,u=0,l=S(a),m;for(;d<2&&c+1<e.length;){let f=e[c].end;for(;++c<e.length&&e[c].kind!=="rest";){if(e[c].kind==="unknown"){u=1/0;break}u+=S(e[c])}if(c>=e.length||u>60)break;let g=e[c];if(!t.some(v=>v>=f-5&&v<=g.start+5))break;if(d++,l+=S(g),l>=1440){l<2700&&(m={...a,end:g.end,restMinutes:l,detail:"Estimated ferry/train rest. Verify crossing and sleeper access."});break}}m?(s.push(m),o=c):s.push(a)}let r=new Map,n=new Set;for(let o of s){let a=o.restMinutes??S(o);if(o.kind!=="rest"||a<1440||a>=2700)continue;let c=Q(i(o.start),0);if(c!==Q(i(o.end-1),0))continue;let d=r.get(c);d&&(d.restMinutes??S(d))>=a?n.add(o):(d&&n.add(d),r.set(c,o))}return s.filter(o=>!n.has(o))}var Wt={daily_driving:"6.1 \xB7 Daily driving exceeded",daily_rest:"8.2 \xB7 Daily rest taken too late",weekly_compensation:"8.6 \xB7 Weekly rest compensation",country:"Missing start or end country",return_home:"Return for weekly rest",night_work:"Night work over 10 hours",continuous_driving:"7 \xB7 Driving without a break"},se=e=>e==null?"\u2014":Fe(e);function oe(e){return e.length?`<div class="scroll"><table><thead><tr><th>#</th><th>Rule</th><th>From</th><th>To</th><th>Actual</th><th>Limit</th><th>Difference</th><th>Level</th><th>Evidence</th></tr></thead><tbody>${e.map((t,i)=>{let s=t.delta??(t.actual==null?void 0:Math.abs(t.actual-t.limit)),r=t.status||"Calculated",n=r==="Calculated"?"green":r==="Period only"?"blue":"amber";return`<tr><td>${i+1}</td><td>${k(Wt[t.rule]||t.label||t.rule.replaceAll("_"," "))}</td><td>${k(t.start)}</td><td>${k(t.end)}</td><td>${se(t.actual)}</td><td>${se(t.limit)}</td><td>${se(s)}</td><td>${k(t.level||"\u2014")}</td><td><b class="${n}">${k(r)}</b>${t.provisional?"<small>Provisional deadline</small>":""}${t.detail?`<small>${k(t.detail)}</small>`:""}</td></tr>`}).join("")}</tbody></table></div>`:"<p>No rows.</p>"}function je(e,t,i=[]){let s=t?.rows??e.findings,r=a=>s.filter(c=>c.status===a).length,n=r("Unmatched")+r("Unsupported"),o=t?[["CSV rows",s.length],["Calculated",r("Calculated")],["Period only",r("Period only")],["Rest only",r("Rest only")],["CSV only",r("CSV only")],["Unmatched / unsupported",n],["Extra calculations",t.extra.length]]:[["Calculated",s.length],["Duty periods",e.periods.length],["Context checks",e.reviews.length]];return`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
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
 ${k(e.since)} \u2192 ${k(e.until)} \xB7 ${k(e.zone)}
 <section>${o.map(([a,c])=>`<div>${a}<b>${c}</b></div>`).join("")}</section></header>
 ${i.length?`<aside>${i.map(k).join("<br>")}</aside>`:""}
 ${t?`<p><b class="green">Calculated</b> matches rule, both timestamps, actual, limit and difference. <b class="blue">Period only</b> confirms duty boundaries, not a missing mark. <b>Rest only</b> confirms rest times but cannot establish accommodation. <b class="amber">CSV only</b> needs outside evidence. Levels come from the export.</p>
 <p>Check that both files belong to the same driver. Times use the selected zone. The comparison does not verify identity, fines, approval or jurisdiction.</p>`:""}
 ${s.some(a=>a.provisional)?"<aside>A compensation deadline extends beyond the available evidence. The shortfall could still be made up.</aside>":""}
 <h2>${t?"Infringements in export order":"Card calculations"}</h2>${oe(s)}
 ${t?.extra.length?"<h2>Additional calculations</h2>"+oe(t.extra):""}
 <details><summary>Context checks \xB7 ${e.reviews.length} parser findings</summary><p>Crew availability does not prove a qualifying break. Check crew conditions and international rest arrangements manually.</p>${oe(e.reviews.map(a=>({...a,status:"Review",detail:a.reason})))}</details>
 <details><summary>Duty boundaries and country marks \xB7 ${e.periods.length}</summary><p>Includes availability between rests of at least nine hours. Country lookup uses a one-hour tolerance, not a legal deadline.</p>${e.periods.map(a=>`<div>${k(a.start)} \u2192 ${k(a.end)} \xB7 ${k(a.marks)}</div>`).join("")}</details>
 <p>Last activity transition used for full night windows \xB7 ${k(e.observed)}. Range filters use the start of each finding. Only completed rest blocks are allocated to compensation.</p><p>Indicative only. No certification or legal advice. Night work uses ${k(e.night)} and a full 24-hour window from duty start. When multiple reduced rests fall wholly within a week, the estimate selects the longest. Compensation uses oldest eligible debt first. Check ferry eligibility manually. The card cannot establish employer arrangements or all exceptions.</p>
 </main></body></html>`}var U=e=>document.getElementById(e),X=U("card"),ze=U("result"),z=U("save"),K=U("status"),j;function ee(){j=null,URL.revokeObjectURL(z.href),z.removeAttribute("href"),ze.removeAttribute("srcdoc"),document.body.classList.remove("loaded"),K.textContent="",X.value=""}function Be(e){let t=e?je(Ve(j),null,j.warnings):Oe(j);URL.revokeObjectURL(z.href),z.href=URL.createObjectURL(new Blob([t],{type:"text/html;charset=utf-8"})),z.download=e?"review.html":"report.html",ze.srcdoc=t,U("switch").textContent=e?"Show timeline":"Review in Riga time",document.body.classList.add("loaded"),K.textContent="Local card \xB7 "+j.days.length+" days \xB7 "+j.warnings.length+" warnings. Downloaded HTML contains personal data."}U("choose").onclick=()=>X.click();U("clear").onclick=ee;U("switch").onclick=()=>Be(z.download==="report.html");X.onchange=async()=>{let e=X.files[0];if(e){if(ee(),!/\.ddd$/i.test(e.name)||!e.size||e.size>5*1024*1024){K.textContent="Choose a non-empty .ddd driver card up to 5 MB.";return}U("choose").disabled=!0,K.textContent="Reading card on this device\u2026";try{if(j=Se(new Uint8Array(await e.arrayBuffer())),!j.days.length)throw Error();Be(!1)}catch{ee(),K.textContent="No readable driver activity. Check the file or try another card."}finally{U("choose").disabled=!1}}};window.addEventListener("pagehide",ee);})();
