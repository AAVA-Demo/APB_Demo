(function(){
'use strict';
angular.module('creditCardManagementModule').service('CardManagementService',['$http','$q','$cacheFactory','API_CONFIG','AuthFactory',function($http,$q,$cacheFactory,API_CONFIG,AuthFactory){
var cache=$cacheFactory('cardCache');
this.getAllCards=function(){
var cacheKey='allCards';
var cachedData=cache.get(cacheKey);
if(cachedData){return $q.resolve(cachedData);}
return $http.get(API_CONFIG.baseUrl+API_CONFIG.endpoints.cards,{headers:{Authorization:'Bearer '+AuthFactory.getAuthToken()}}).then(function(response){
var cards=response.data;
cache.put(cacheKey,cards);
return cards;
});
};
this.getCardById=function(cardId){
return $http.get(API_CONFIG.baseUrl+API_CONFIG.endpoints.cards+'/'+cardId,{headers:{Authorization:'Bearer '+AuthFactory.getAuthToken()}}).then(function(response){
return response.data;
});
};
this.clearCache=function(){
cache.removeAll();
};
}]);
})();