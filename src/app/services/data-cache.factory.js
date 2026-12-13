(function(){
'use strict';
angular.module('creditCardApp').factory('DataCacheFactory',['$cacheFactory',function($cacheFactory){
var cache=$cacheFactory('dataCache');
var ttlMap={};
return{
get:function(key){
var entry=ttlMap[key];
if(entry&&Date.now()>entry.expiry){this.remove(key);return null;}
return cache.get(key);
},
put:function(key,value,ttlSeconds){
cache.put(key,value);
if(ttlSeconds){ttlMap[key]={expiry:Date.now()+(ttlSeconds*1000)};}
},
remove:function(key){cache.remove(key);delete ttlMap[key];},
clear:function(){cache.removeAll();ttlMap={};}
};
}]);
})();