(function(){
'use strict';
angular.module('cardManagement').factory('CardDataFactory',['$http','$q','$cacheFactory','API_ENDPOINTS',function($http,$q,$cacheFactory,API_ENDPOINTS){
var factory={};
var cache=$cacheFactory('cardDataCache');
factory.getCardDetails=function(cardId){
var deferred=$q.defer();
var cached=cache.get(cardId);
if(cached){
deferred.resolve(cached);
return deferred.promise;
}
$http.get(API_ENDPOINTS.CARDS+'/'+cardId).then(function(response){
cache.put(cardId,response.data);
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
return factory;
}]);
})();