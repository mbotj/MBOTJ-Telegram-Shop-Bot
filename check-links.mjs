import assert from "node:assert/strict";
import {readFileSync} from "node:fs";

const products = ["telegram-premium","telegram-stars","channel-boost","esim","tron-energy","multichain-gas","address-monitoring","token-exchange","proxy-ip","sms","telegram-account","accounts","traffic-service"];
for (const lang of ["zh","en","hi","es","ar"]) {
  const suffix = lang==="zh" ? "" : "."+lang;
  const base = "https://mbotj.com/" + (suffix ? lang+"/":"") + "products/";
  const content = readFileSync("README"+suffix+".md","utf8");
  const links = content.split("\n").filter(line=>line.includes("?start="));
  const seen = new Set();
  for (const line of links) {
    const sku = line.split(base)[1].split("/")[0];
    assert.ok(line.includes("(https://t.me/mbotjbot?start=go_gh_"+sku+"_"+lang+")"),line);
    seen.add(sku);
  }
  assert.deepEqual(seen,new Set(products));
  for (const key of products.slice(0,6))
    assert.ok(content.includes("("+base+key+"/calculator/)"),lang+" "+key);
  console.log(lang,links.length,"product links and 6 tools");
}
