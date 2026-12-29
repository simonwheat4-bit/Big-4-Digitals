// Hosted identity comes only from the Sites authentication dispatch.
function actorOf(req,env,s){
 const id=req.headers.get('oai-authenticated-user-id'), email=(req.headers.get('oai-authenticated-user-email')||'').trim().toLowerCase();
 if(!id||!email)return null;
 let admin=typeof env.ADMIN_EMAIL==='string'&&email===env.ADMIN_EMAIL.trim().toLowerCase();
 let grants=(s.roles||[]).filter(r=>r.email===email);
 return {email,id,admin,grants};
}
function canRole(actor,bid,role){return !!(actor&&(actor.admin||actor.grants.some(r=>r.businessId===bid&&(r.role==='merchant'||(role==='staff'&&r.role==='staff')))))}
function scoped(s,actor,view){
 if(!actor)throw Error('Sign in to continue.');
 if(view==='admin'&&!actor.admin)throw Error('Administrator access required.');
 if(actor.admin)return {...s,roles:s.roles||[],actor:{kind:'admin',preview:view!=='admin'}};
 const allowed=new Set(actor.grants.filter(r=>view==='staff'||r.role==='merchant').map(r=>r.businessId));
 const businesses=s.businesses.filter(b=>allowed.has(b.id)&&b.status!=='suspended');
 if(!businesses.length)throw Error('No '+(view==='staff'?'staff':'business owner')+' access. Ask your administrator to invite your ChatGPT account.');
 const ids=new Set(businesses.map(b=>b.id));
 const customers=s.customers.filter(c=>ids.has(c.businessId)).map(c=>view==='staff'?{...c,contact:'',birthday:'',referredBy:''}:c);
 const events=view==='staff'?[]:s.events.filter(e=>ids.has(e.businessId));
 const roles=view==='staff'?[]:(s.roles||[]).filter(r=>ids.has(r.businessId)&&r.role==='staff');
 return {...s,businesses,customers,events,campaignRuns:view==='staff'?[]:s.campaignRuns.filter(r=>ids.has(r.businessId)),roles,actor:{kind:view==='staff'?'staff':'merchant',preview:false}};
}
function authorize(s,actor,a,view){
 if(!actor)throw Error('Sign in to continue.');
 if(a.type==='addBusiness'||a.type==='setBusinessPlan') {if(!actor.admin||view!=='admin')throw Error('Administrator access required.');return;}
 const b=getBusiness(s,a.businessId);
 if(!actor.admin&&b.status==='suspended')throw Error('This workspace is suspended.');
 if(a.type==='grantRole'||a.type==='revokeRole'){
  if(actor.admin&&view==='admin')return;
  if(view!=='business'||!canRole(actor,b.id,'merchant'))throw Error('Business owner access required.');
  if(a.type==='grantRole'&&a.role!=='staff')throw Error('Only the super admin can grant business owner access.');
  if(a.type==='revokeRole'&&!(s.roles||[]).some(r=>r.id===a.id&&r.businessId===b.id&&r.role==='staff'))throw Error('Only staff access can be revoked here.');
  return;
 }
 const staffAction=['earn','redeem'].includes(a.type);
 if(view==='staff'&&!staffAction)throw Error('Staff scanner cannot change business settings.');
 if(!canRole(actor,b.id,staffAction?'staff':'merchant'))throw Error('You do not have access to this business.');
}
function publicState(s,params){
 const code=params.get('card'),bid=params.get('join');let c=code?s.customers.find(c=>c.code===code):null;
 let b=s.businesses.find(x=>x.id===(c?.businessId||bid));
 if(!b||b.status==='suspended')return {business:null,customer:null};
 return {business:{id:b.id,name:b.name,category:b.category,program:b.program,symbol:b.symbol,color:b.color,accent:b.accent,designStyle:b.designStyle,logo:b.logo,mode:b.mode,unit:b.unit,threshold:b.threshold,reward:b.reward},customer:c?{id:c.id,name:c.name,balance:c.balance,code:c.code,businessId:c.businessId}:null};
}
