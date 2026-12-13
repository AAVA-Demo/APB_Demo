(function(){
'use strict';
angular.module('creditCardApp').factory('CardCacheFactory',['$cacheFactory',function($cacheFactory){
var cache=$cacheFactory('cardCache');
var ttl=600000;
var timestamps={};
return{
get:function(key){
var ts=timestamps[key];
if(ts&&(Date.now()-ts)>ttl){this.remove(key);return null;}
return cache.get(key);
},
put:function(key,value){cache.put(key,value);timestamps[key]=Date.now();},
remove:function(key){cache.remove(key);delete timestamps[key];},
clear:function(){cache.removeAll();timestamps={};}
};
}]);
})();