(function(){
'use strict';
angular.module('creditCardApp')
.service('CreditCardDataService',['$http','$q','$cacheFactory','AuthService',function($http,$q,$cacheFactory,AuthService){
var cache=$cacheFactory('cardCache');
var self=this;
var mockCards=[
{cardId:'card1',cardNumber:'****1234',cardType:'Visa',bankName:'Chase',creditLimit:10000,currentBalance:3500,availableCredit:6500,outstandingAmount:3500,monthlySpend:1200,status:'active'},
{cardId:'card2',cardNumber:'****5678',cardType:'Mastercard',bankName:'Citi',creditLimit:15000,currentBalance:5000,availableCredit:10000,outstandingAmount:5000,monthlySpend:1800,status:'active'},
{cardId:'card3',cardNumber:'****9012',cardType:'Amex',bankName:'American Express',creditLimit:20000,currentBalance:8000,availableCredit:12000,outstandingAmount:8000,monthlySpend:2500,status:'active'}
];
self.getAllCards=function(userId){
var cached=cache.get('allCards');
if(cached){
return $q.resolve(cached);
}
return $q.resolve(mockCards).then(function(cards){
cache.put('allCards',cards);
return cards;
});
};
self.getCardById=function(cardId){
return $q.resolve(mockCards.find(function(c){return c.cardId===cardId;}));
};
self.refreshCache=function(){
cache.removeAll();
};
}]);
})();