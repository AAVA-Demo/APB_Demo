(function(){
'use strict';
angular.module('creditCardManagementModule').service('CardService',['$http','$q','$cacheFactory','API_CONFIG',function($http,$q,$cacheFactory,API_CONFIG){
const cache=$cacheFactory('cardCache');
const baseUrl=API_CONFIG.baseUrl+API_CONFIG.endpoints.cards;
this.getAllCards=function(){
const cached=cache.get('allCards');
if(cached){return $q.resolve(cached);}
return $http.get(baseUrl).then(function(response){
cache.put('allCards',response.data);
return response.data;
});
};
this.getCardById=function(cardId){
const cacheKey='card_'+cardId;
const cached=cache.get(cacheKey);
if(cached){return $q.resolve(cached);}
return $http.get(baseUrl+'/'+cardId).then(function(response){
cache.put(cacheKey,response.data);
return response.data;
});
};
}]);
})();