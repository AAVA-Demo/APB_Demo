(function(){
'use strict';
angular.module('creditCardApp').factory('CardCacheFactory',CardCacheFactory);
CardCacheFactory.$inject=['$cacheFactory'];
function CardCacheFactory($cacheFactory){
var cache=$cacheFactory('multiCardCache',{capacity:50});
var TTL=600000;
return{put:function(key,value){
var entry={value:value,timestamp:Date.now()};
cache.put(key,entry);},get:function(key){
var entry=cache.get(key);
if(!entry)return null;
if(Date.now()-entry.timestamp>TTL){
cache.remove(key);
return null;}
return entry.value;},remove:function(key){
cache.remove(key);},removeAll:function(){
cache.removeAll();}};
}
})();