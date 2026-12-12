(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataFactory',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
var cache=$cacheFactory('creditCardCache');
var factory={};
factory.fetchAllCards=function(){
var deferred=$q.defer();
var cachedData=cache.get('allCards');
if(cachedData){
deferred.resolve(cachedData);
}else{
$http.get('/api/creditcards').then(function(response){
var cards=response.data.map(function(card){
return{
cardId:card.cardId,
cardNumber:card.cardNumber,
cardType:card.cardType,
issuer:card.issuer,
creditLimit:card.creditLimit,
availableCredit:card.availableCredit,
outstandingAmount:card.outstandingAmount,
monthlySpend:card.monthlySpend,
currentBalance:card.currentBalance,
utilizationRate:card.currentBalance/card.creditLimit*100,
status:card.status,
lastUpdated:new Date(card.lastUpdated)
};
});
cache.put('allCards',cards);
deferred.resolve(cards);
},function(error){
deferred.reject(error);
});
}
return deferred.promise;
};
factory.fetchCardsByIds=function(cardIds){
var deferred=$q.defer();
var cacheKey='cards_'+cardIds.join('_');
var cachedData=cache.get(cacheKey);
if(cachedData){
deferred.resolve(cachedData);
}else{
$http.get('/api/creditcards',{params:{ids:cardIds.join(',')}}).then(function(response){
var cards=response.data;
cache.put(cacheKey,cards);
deferred.resolve(cards);
},function(error){
deferred.reject(error);
});
}
return deferred.promise;
};
factory.fetchCardById=function(cardId){
var deferred=$q.defer();
var cacheKey='card_'+cardId;
var cachedData=cache.get(cacheKey);
if(cachedData){
deferred.resolve(cachedData);
}else{
$http.get('/api/creditcards/'+cardId).then(function(response){
cache.put(cacheKey,response.data);
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
}
return deferred.promise;
};
factory.clearCache=function(){
cache.removeAll();
};
return factory;
}]);
})();