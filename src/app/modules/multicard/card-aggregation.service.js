(function(){
'use strict';
angular.module('app.multicard').service('CardAggregationService',CardAggregationService);
CardAggregationService.$inject=['$http','$q','CardCacheFactory'];
function CardAggregationService($http,$q,CardCacheFactory){
this.fetchAllCards=function(){
var deferred=$q.defer();
var cacheKey='allCards';
var cachedData=CardCacheFactory.get(cacheKey);
if(cachedData){
deferred.resolve(cachedData);
return deferred.promise;}
$http.get('/api/creditcards/all').then(function(response){
var portfolio={cards:response.data,totalCards:response.data.length,selectedCardId:null,lastSync:new Date()};
CardCacheFactory.put(cacheKey,portfolio);
deferred.resolve(portfolio);},function(error){
deferred.reject(error);});
return deferred.promise;};
}
})();