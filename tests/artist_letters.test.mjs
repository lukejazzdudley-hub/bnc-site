import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const source = readFileSync(new URL('../cadence/resources/letters.mjs',import.meta.url),'utf8');

test('production form requests confirmation only once, with no real network or cookies',async()=>{
  for(const [reply,expected] of [[202,/confirm your address/],[429,/wait an hour/],[503,/unavailable/],[null,/connection/]]){
    let submit, reset=false, requests=0;
    const status={},button={};
    const form={
      action:'https://example.org/confirmation', hidden:true, dataset:{enabled:'true'},
      querySelector:()=>button,
      addEventListener:(type,fn)=>{assert.equal(type,'submit');submit=fn;},
      reset:()=>{reset=true;}
    };
    runInNewContext(source,{
      location:{origin:'https://brandnamechanges.com'},
      document:{querySelector:selector=>selector==='#letters-form'?form:status},
      URLSearchParams, AbortSignal,
      FormData:class {constructor(){return [['email','artist@example.org'],['consent','artist-letters-v1']];}},
      fetch:async (url,options)=>{
        requests++;
        assert.equal(url,form.action);
        assert.equal(options.method,'POST');
        assert.equal(options.body.get('consent'),'artist-letters-v1');
        assert.equal(options.credentials,'omit');
        assert.equal(options.referrerPolicy,'no-referrer');
        if(!reply)throw new Error('mock offline');
        return {status:reply};
      }
    });
    assert.equal(form.hidden,false);
    const event={preventDefault(){}};
    const first=submit(event);
    assert.equal(button.disabled,true);
    await Promise.all([first,submit(event)]);
    assert.equal(requests,1);
    assert.equal(button.disabled,false);
    assert.equal(reset,reply===202);
    assert.match(status.textContent,expected);
  }
});

test('the production preview fails closed until the list is ready',async()=>{
  const form = {hidden:true,dataset:{enabled:'false'},querySelector:()=>({}),
    addEventListener:(_,fn)=>{form.submit=fn;}};
  let contacted = false;
  runInNewContext(source,{
    location:{origin:'https://brandnamechanges.com'},
    document:{querySelector:selector=>selector==='#letters-form'?form:{}},
    fetch:async()=>{contacted=true;}
  });
  assert.equal(form.hidden,true);
  await form.submit({preventDefault(){}});
  assert.equal(contacted,false);
});
