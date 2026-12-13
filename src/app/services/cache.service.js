(function(){
'use strict';
angular.module('creditCardApp').service('CacheService',['$cacheFactory',function($cacheFactory){
var cache=$cacheFactory('appCache',{capacity:50});
this.get=function(key){
var data=cache.get(key);
if(data&&data.expiry>Date.now()){
return data.value;
}
cache.remove(key);
return null;
};
this.put=function(key,value,ttl){
var expiry=Date.now()+(ttl||300000);
cache.put(key,{value:value,expiry:expiry});
};
this.remove=function(key){
cache.remove(key);
};
this.clear=function(){
cache.removeAll();
};
}]);
})();