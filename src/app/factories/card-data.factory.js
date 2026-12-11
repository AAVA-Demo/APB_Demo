(function(){
'use strict';
angular.module('creditCardApp').factory('CardDataFactory',['$http','$log','$q',function($http,$log,$q){
var factory={};
var mockCards=[
{cardId:'1',cardNumber:'****1234',cardType:'Visa',bankName:'Chase Bank',cardholderName:'John Doe',creditLimit:10000,currentBalance:3200,availableCredit:6800,outstandingAmount:3200,monthlySpend:1250.50,utilizationPercentage:32,expiryDate:'12/2025',status:'Active',lastTransactionDate:new Date()},
{cardId:'2',cardNumber:'****5678',cardType:'Mastercard',bankName:'Citi Bank',cardholderName:'John Doe',creditLimit:15000,currentBalance:4500,availableCredit:10500,outstandingAmount:4500,monthlySpend:890.75,utilizationPercentage:30,expiryDate:'06/2026',status:'Active',lastTransactionDate:new Date()},
{cardId:'3',cardNumber:'****9012',cardType:'Amex',bankName:'American Express',cardholderName:'John Doe',creditLimit:20000,currentBalance:8000,availableCredit:12000,outstandingAmount:8000,monthlySpend:2100.00,utilizationPercentage:40,expiryDate:'09/2027',status:'Active',lastTransactionDate:new Date()}
];
factory.fetchAllCards=function(){
var deferred=$q.defer();
setTimeout(function(){
deferred.resolve(angular.copy(mockCards));
},500);
return deferred.promise;
};
factory.fetchCardById=function(cardId){
var deferred=$q.defer();
setTimeout(function(){
var card=mockCards.find(function(c){return c.cardId===cardId;});
if(card){
deferred.resolve(angular.copy(card));
}else{
deferred.reject('Card not found');
}
},500);
return deferred.promise;
};
return factory;
}]);
})();