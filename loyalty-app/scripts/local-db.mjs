import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
export function createDB(file=':memory:'){const db=new DatabaseSync(file);db.exec(readFileSync(new URL('../drizzle/0000_state.sql',import.meta.url),'utf8'));return {prepare(sql){let args=[];return {bind(...a){args=a;return this},async first(){return db.prepare(sql).get(...args)},async run(){let r=db.prepare(sql).run(...args);return {meta:{changes:Number(r.changes)}}}}}}}
