(function(){
'use strict';
angular.module('cardManagement').service('CardService',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
var self=this;
var cardCache=$cacheFactory('cardCache');
self.getAllCards=function(){
var cached=cardCache.get('allCards');
if(cached){
return $q.resolve(cached);
}
return self.getMockCards().then(function(cards){
cardCache.put('allCards',cards);
return cards;
});
};
self.getCardById=function(cardId){
return self.getAllCards().then(function(cards){
var card=cards.find(function(c){return c.cardId===cardId;});
if(card){
return card;
}
return $q.reject('Card not found');
});
};
self.getMockCards=function(){
var mockCards=[
{cardId:'1',cardNumber:'**** **** **** 1234',cardHolderName:'John Doe',bankName:'Chase Bank',cardType:'Visa',totalCreditLimit:10000,currentBalance:3500,outstandingAmount:3500,monthlySpend:1200,lastTransactionDate:new Date('2024-01-15'),isActive:true},
{cardId:'2',cardNumber:'**** **** **** 5678',cardHolderName:'John Doe',bankName:'Citi Bank',cardType:'Mastercard',totalCreditLimit:15000,currentBalance:5000,outstandingAmount:5000,monthlySpend:1800,lastTransactionDate:new Date('2024-01-18'),isActive:true},
{cardId:'3',cardNumber:'**** **** **** 9012',cardHolderName:'John Doe',bankName:'Bank of America',cardType:'Visa',totalCreditLimit:8000,currentBalance:2000,outstandingAmount:2000,monthlySpend:900,lastTransactionDate:new Date('2024-01-20'),isActive:true}
];
return $q.resolve(mockCards.map(function(card){
card.availableCredit=card.totalCreditLimit-card.currentBalance;
return card;
}));
};
self.clearCache=function(){
cardCache.removeAll();
};
}]);
})();