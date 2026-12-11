(function(){
'use strict';
angular.module('creditCardApp').service('CacheService',['$cacheFactory','$timeout',function($cacheFactory,$timeout){
var cache=$cacheFactory('appCache');
var ttl=900000;
this.checkCache=function(key){
var cached=cache.get(key);
if(cached&&cached.timestamp&&(Date.now()-cached.timestamp<ttl)){
return cached.data;
}
return null;
};
this.storeCache=function(key,data){
cache.put(key,{data:data,timestamp:Date.now()});
};
this.updateCache=function(key,data){
this.storeCache(key,data);
};
this.clearCache=function(key){
if(key){
cache.remove(key);
}else{
cache.removeAll();
}
};
}]);
})();