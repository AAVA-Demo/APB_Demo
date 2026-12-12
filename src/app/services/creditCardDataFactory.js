(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataFactory',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
var cache=$cacheFactory('creditCardCache');
var factory={};
factory.fetchAllCards=function(){
var cached=cache.get('allCards');
if(cached){return $q.resolve(cached);}
return $http.get('/api/creditcards').then(function(response){
cache.put('allCards',response.data);
return response.data;});};
factory.fetchCardsByIds=function(cardIds){
var cacheKey='cards_'+cardIds.join('_');
var cached=cache.get(cacheKey);
if(cached){return $q.resolve(cached);}
return $http.get('/api/creditcards',{params:{ids:cardIds.join(',')}}).then(function(response){
cache.put(cacheKey,response.data);
return response.data;});};
factory.fetchCardById=function(cardId){
var cached=cache.get('card_'+cardId);
if(cached){return $q.resolve(cached);}
return $http.get('/api/creditcards/'+cardId).then(function(response){
cache.put('card_'+cardId,response.data);
return response.data;});};
factory.clearCache=function(){
cache.removeAll();};
return factory;
}]);
})();