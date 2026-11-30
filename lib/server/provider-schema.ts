// A narrow, anchored character class avoids the broad substring grammar used
// to merely require "some Chinese". Keep semantic validation on the server.
export const soundAlikePattern = "^[㐀-鿿 ，。！？、；：·“”‘’（）,.!?;:'\"()\\-]+$";
export function constrainPronunciationSchema(schema:object):object {
 const copy=JSON.parse(JSON.stringify(schema));
 function visit(value:unknown){
  if(!value||typeof value!=='object')return;
  const node=value as Record<string,any>;
  if(node.properties?.soundAlike)node.properties.soundAlike={...node.properties.soundAlike,pattern:soundAlikePattern};
  if(node.properties?.soundAlikes?.items)node.properties.soundAlikes.items={...node.properties.soundAlikes.items,pattern:soundAlikePattern};
  Object.values(node).forEach(v=>{if(Array.isArray(v))v.forEach(visit);else visit(v);});
 }
 visit(copy);return copy;
}
