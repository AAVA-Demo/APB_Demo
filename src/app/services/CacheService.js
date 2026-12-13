(function(){
'use strict';
angular.module('creditCardApp').service('CacheService',['$cacheFactory',function($cacheFactory){
var cache=$cacheFactory('appCache');
this.get=function(key){
return cache.get(key);
};
this.put=function(key,value,ttl){
cache.put(key,{data:value,timestamp:Date.now(),ttl:ttl||30000});
};
this.remove=function(key){
cache.remove(key);
};
this.isValid=function(key){
var item=cache.get(key);
if(!item)return false;
if(Date.now()-item.timestamp>item.ttl){
this.remove(key);
return false;
}
return true;
};
}]);
})();