(function(){
'use strict';
angular.module('creditCardModule').service('CardDetailsService',['$http','$q','$cacheFactory','API_CONFIG','AuthFactory',function($http,$q,$cacheFactory,API_CONFIG,AuthFactory){
const self=this;
const cache=$cacheFactory('cardCache');
self.getAllCards=function(){
const cachedCards=cache.get('allCards');
if(cachedCards){
const deferred=$q.defer();
deferred.resolve(cachedCards);
return deferred.promise;
}
const deferred=$q.defer();
$http.get(API_CONFIG.baseUrl+'/cards',{headers:{Authorization:'Bearer '+AuthFactory.getAuthToken()}}).then(function(response){
cache.put('allCards',response.data);
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
self.getCardById=function(cardId){
const cacheKey='card_'+cardId;
const cachedCard=cache.get(cacheKey);
if(cachedCard){
const deferred=$q.defer();
deferred.resolve(cachedCard);
return deferred.promise;
}
const deferred=$q.defer();
$http.get(API_CONFIG.baseUrl+'/cards/'+cardId,{headers:{Authorization:'Bearer '+AuthFactory.getAuthToken()}}).then(function(response){
cache.put(cacheKey,response.data);
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
self.clearCache=function(){
cache.removeAll();
};
}]);
})();