(function(){
'use strict';
angular.module('creditCardApp').service('CacheService',['$cacheFactory',function($cacheFactory){
var cache=$cacheFactory('appCache');
var ttlMap={};
this.get=function(key){
var entry=ttlMap[key];
if(entry&&entry.expiry>Date.now()){
return cache.get(key);
}
if(entry){
cache.remove(key);
delete ttlMap[key];
}
return undefined;
};
this.put=function(key,value,ttl){
cache.put(key,value);
ttlMap[key]={expiry:Date.now()+(ttl||300000)};
};
this.remove=function(key){
cache.remove(key);
delete ttlMap[key];
};
this.clear=function(){
cache.removeAll();
ttlMap={};
};
}]);
})();