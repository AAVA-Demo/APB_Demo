(function(){
'use strict';
angular.module('creditCardApp').factory('CardRepositoryFactory',['$http','$q','$cacheFactory','CardIssuerService','API_CONFIG',function($http,$q,$cacheFactory,CardIssuerService,API_CONFIG){
var cache=$cacheFactory('cardCache');
return{getUserCards:function(userId){
var cacheKey='cards_'+userId;
var cached=cache.get(cacheKey);
if(cached){return $q.resolve(cached);}
var deferred=$q.defer();
var mockCards=[{cardId:'card1',cardNumber:'**** **** **** 1234',cardType:'Visa',issuerId:'issuer1',creditLimit:10000,availableCredit:7500,outstandingBalance:2500,monthlySpend:1075.50,expiryDate:'12/25',status:'Active'},{cardId:'card2',cardNumber:'**** **** **** 5678',cardType:'MasterCard',issuerId:'issuer2',creditLimit:15000,availableCredit:12000,outstandingBalance:3000,monthlySpend:500.00,expiryDate:'06/26',status:'Active'},{cardId:'card3',cardNumber:'**** **** **** 9012',cardType:'American Express',issuerId:'issuer3',creditLimit:20000,availableCredit:18000,outstandingBalance:2000,monthlySpend:130.00,expiryDate:'03/27',status:'Active'}];
var issuerPromises=mockCards.map(function(card){return CardIssuerService.getIssuerDetails(card.issuerId).then(function(issuer){card.issuerName=issuer.name;return card;});});
$q.all(issuerPromises).then(function(enrichedCards){
enrichedCards.forEach(function(card){card.utilizationRate=((card.outstandingBalance/card.creditLimit)*100).toFixed(2);});
var portfolio={userId:userId,cards:enrichedCards,totalCards:enrichedCards.length,lastSynced:new Date()};
cache.put(cacheKey,portfolio);
deferred.resolve(portfolio);
},function(error){deferred.reject(error);});
return deferred.promise;
}};
}]);
})();