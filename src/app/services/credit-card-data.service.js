(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardDataService',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
var self=this;
var cache=$cacheFactory('creditCardCache');
var CACHE_KEY='allCards';
var CACHE_TTL=300000;
self.getAllCards=function(){
var cached=cache.get(CACHE_KEY);
if(cached&&(Date.now()-cached.timestamp)<CACHE_TTL){
return $q.resolve(cached.data);
}
return $http.get('/api/cards').then(function(response){
var cards=response.data;
cache.put(CACHE_KEY,{data:cards,timestamp:Date.now()});
return cards;
},function(error){
return $q.reject(error);
});
};
self.getCardDetails=function(cardId){
return $http.get('/api/cards/'+cardId).then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
};
self.clearCache=function(){
cache.remove(CACHE_KEY);
};
}]);
})();