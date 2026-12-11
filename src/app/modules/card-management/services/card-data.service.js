(function(){
'use strict';
angular.module('cardManagement').service('CardDataService',['$http','$q','$cacheFactory','API_CONFIG',function($http,$q,$cacheFactory,API_CONFIG){
var self=this;
var cache=$cacheFactory('cardDataCache');
var CACHE_KEY='userCards';
var CACHE_TTL=300000;
self.getAllCards=function(userId){
var deferred=$q.defer();
var cachedData=cache.get(CACHE_KEY);
var now=Date.now();
if(cachedData&&(now-cachedData.timestamp)<CACHE_TTL){
deferred.resolve(cachedData.data);
return deferred.promise;
}
$http.get(API_CONFIG.baseUrl+'/cards',{params:{userId:userId},timeout:API_CONFIG.timeout}).then(function(response){
var cards=response.data||[];
cache.put(CACHE_KEY,{data:cards,timestamp:Date.now()});
deferred.resolve(cards);
},function(error){
if(cachedData){
deferred.resolve(cachedData.data);
}else{
deferred.reject(error);
}
});
return deferred.promise;
};
self.clearCache=function(){
cache.removeAll();
};
}]);
})();