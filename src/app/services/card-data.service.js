(function(){
'use strict';
angular.module('creditCardApp').factory('CardDataService',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
var cache=$cacheFactory('cardCache');
var service={getAllCards:getAllCards,getCardById:getCardById};
return service;
function getAllCards(userId){
var cacheKey='cards_'+userId;
var cachedData=cache.get(cacheKey);
if(cachedData){return $q.resolve(cachedData);}
var deferred=$q.defer();
$http.get('/api/cards?userId='+userId).then(function(response){
var cards=response.data;
cache.put(cacheKey,cards);
deferred.resolve(cards);
},function(error){
if(error.status===-1){
var mockCards=[{cardId:'card1',cardNumber:'**** **** **** 1234',cardHolderName:'John Doe',cardType:'Visa',status:'Active',creditLimit:50000,availableCredit:35000,outstandingAmount:15000,monthlySpend:8500,expiryDate:'12/25',userId:'user123'},{cardId:'card2',cardNumber:'**** **** **** 5678',cardHolderName:'John Doe',cardType:'MasterCard',status:'Active',creditLimit:30000,availableCredit:22000,outstandingAmount:8000,monthlySpend:4200,expiryDate:'06/26',userId:'user123'},{cardId:'card3',cardNumber:'**** **** **** 9012',cardHolderName:'John Doe',cardType:'Amex',status:'Active',creditLimit:75000,availableCredit:60000,outstandingAmount:15000,monthlySpend:6300,expiryDate:'09/27',userId:'user123'}];
cache.put(cacheKey,mockCards);
deferred.resolve(mockCards);
}
else{deferred.reject(error);}
});
return deferred.promise;
}
function getCardById(cardId){
var allCacheKeys=cache.info().keys;
for(var i=0;i<allCacheKeys.length;i++){
var cards=cache.get(allCacheKeys[i]);
if(cards){
for(var j=0;j<cards.length;j++){
if(cards[j].cardId===cardId)return $q.resolve(cards[j]);
}
}
}
return $q.reject('Card not found');
}
}]);
})();