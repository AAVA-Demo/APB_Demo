(function(){
'use strict';
angular.module('analytics.module').factory('CacheManager',['$cacheFactory',function($cacheFactory){
const cache=$cacheFactory('analyticsCache');
const TTL=15*60*1000;
return{get:function(key){
const item=cache.get(key);
if(item&&(Date.now()-item.timestamp)<TTL){return item.data;}
cache.remove(key);
return null;
},put:function(key,data){
cache.put(key,{data:data,timestamp:Date.now()});
}};
}]);
})();