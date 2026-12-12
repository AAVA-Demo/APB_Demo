(function(){
'use strict';
angular.module('creditCardApp').service('CardManagementService',['CardDataFactory','CardIssuerService','$q','$cacheFactory',function(CardDataFactory,CardIssuerService,$q,$cacheFactory){
var cache=$cacheFactory('cardCache');
var CACHE_KEY='userCards';
var CACHE_TTL=300000;
this.getAllUserCards=function(){
var cachedData=cache.get(CACHE_KEY);
if(cachedData){
return $q.resolve(cachedData);
}
var deferred=$q.defer();
CardDataFactory.fetchCards().then(function(cards){
var enrichedCards=cards.map(function(card){
card.cardNumber=maskCardNumber(card.cardNumber);
return card;
});
cache.put(CACHE_KEY,enrichedCards);
deferred.resolve(enrichedCards);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
this.getCardById=function(cardId){
var deferred=$q.defer();
this.getAllUserCards().then(function(cards){
var card=cards.find(function(c){return c.cardId===cardId;});
if(card){
deferred.resolve(card);
}else{
deferred.reject({message:'Card not found'});
}
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
this.clearCache=function(){
cache.remove(CACHE_KEY);
};
function maskCardNumber(cardNumber){
if(!cardNumber||cardNumber.length<10)return cardNumber;
return cardNumber.slice(0,6)+'******'+cardNumber.slice(-4);
}
}]);
})();