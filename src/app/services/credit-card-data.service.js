(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardDataService',['$http','$q','DataRepositoryService',function($http,$q,DataRepositoryService){
var self=this;
var mockCards=[
{cardId:'C001',cardNumber:'****1234',cardHolderName:'John Doe',cardType:'Visa',creditLimit:50000,currentBalance:12000,availableCredit:38000,utilization:24,status:'active',expiryDate:'12/25',monthlySpend:5000},
{cardId:'C002',cardNumber:'****5678',cardHolderName:'John Doe',cardType:'MasterCard',creditLimit:30000,currentBalance:8000,availableCredit:22000,utilization:26.67,status:'active',expiryDate:'06/26',monthlySpend:3000},
{cardId:'C003',cardNumber:'****9012',cardHolderName:'John Doe',cardType:'Amex',creditLimit:70000,currentBalance:15000,availableCredit:55000,utilization:21.43,status:'active',expiryDate:'09/27',monthlySpend:7000}
];
self.getAllCards=function(){
var deferred=$q.defer();
var cached=DataRepositoryService.get('allCards');
if(cached){
deferred.resolve(cached);
}else{
setTimeout(function(){
DataRepositoryService.put('allCards',mockCards);
deferred.resolve(mockCards);
},200);
}
return deferred.promise;
};
self.getCardDetails=function(cardIds){
var deferred=$q.defer();
var cards=mockCards.filter(function(c){return cardIds.indexOf(c.cardId)!==-1;});
deferred.resolve(cards);
return deferred.promise;
};
self.getCardSpendAnalysis=function(cardId){
var deferred=$q.defer();
var card=mockCards.find(function(c){return c.cardId===cardId;});
if(card){
var analysis={
cardId:cardId,
monthlySpend:card.monthlySpend,
categoryBreakdown:[
{category:'Food & Dining',amount:card.monthlySpend*0.3},
{category:'Fuel',amount:card.monthlySpend*0.15},
{category:'Shopping',amount:card.monthlySpend*0.25},
{category:'Travel',amount:card.monthlySpend*0.1},
{category:'Entertainment',amount:card.monthlySpend*0.1},
{category:'Utilities',amount:card.monthlySpend*0.05},
{category:'Miscellaneous',amount:card.monthlySpend*0.05}
]
};
deferred.resolve(analysis);
}else{
deferred.reject('Card not found');
}
return deferred.promise;
};
}]);
})();