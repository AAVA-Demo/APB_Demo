(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardService',['$http','$q','$cacheFactory','API_CONFIG','CardModel',function($http,$q,$cacheFactory,API_CONFIG,CardModel){
var cache=$cacheFactory('creditCardCache');
var self=this;
self.getAllCards=function(){
var cachedData=cache.get('allCards');
if(cachedData){
return $q.resolve(cachedData);
}
return $http.get(API_CONFIG.baseUrl+API_CONFIG.endpoints.cards).then(function(response){
var cards=response.data.map(function(card){return new CardModel(card);});
cache.put('allCards',cards);
setTimeout(function(){cache.remove('allCards');},300000);
return cards;
}).catch(function(error){
return $q.reject(error);
});
};
self.getCardById=function(cardId){
return $http.get(API_CONFIG.baseUrl+API_CONFIG.endpoints.cards+'/'+cardId).then(function(response){
return new CardModel(response.data);
}).catch(function(error){
return $q.reject(error);
});
};
}]);
})();