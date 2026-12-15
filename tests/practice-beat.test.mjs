import assert from 'node:assert/strict';
import test from 'node:test';
import {practiceWav} from '../cadence/resources/practice-beat.mjs';
test('eight complete bars, accurate sample count and little-endian mono PCM',()=>{
 for(const bpm of [60,87,90,160]){
  const wave = new DataView(practiceWav(bpm));
  const frames = Math.round(32*60/bpm*22050);
  assert.equal(wave.byteLength,44+frames*2);
  assert.equal(wave.getUint32(24,true),22050);
  assert.equal(wave.getUint32(40,true),frames*2);
  assert.equal(wave.getInt16(wave.byteLength-2,true),0);
  for(let beat=0;beat<32;beat++){
   const i = Math.round(beat*60/bpm*22050);
   assert.notEqual(wave.getInt16(44+(i+48)*2,true),0);
  }
 }
 for(const bad of [0,NaN,59,100.5,161,Infinity])assert.throws(()=>practiceWav(bad), RangeError);
});
