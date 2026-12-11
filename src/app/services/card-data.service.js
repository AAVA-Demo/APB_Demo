(function(){
'use strict';
angular.module('creditCardApp').service('CardDataService',['$http','$q','AuthFactory',function($http,$q,AuthFactory){
const service=this;
const API_BASE='/api';
const mockCards=[
{cardId:'1',cardNumber:'**** **** **** 1234',cardHolderName:'John Doe',cardType:'Visa',creditLimit:50000,availableCredit:35000,outstandingAmount:15000,status:'Active',expiryDate:'12/25',monthlySpend:8500,issuer:'HDFC Bank'},
{cardId:'2',cardNumber:'**** **** **** 5678',cardHolderName:'John Doe',cardType:'MasterCard',creditLimit:30000,availableCredit:22000,outstandingAmount:8000,status:'Active',expiryDate:'06/26',monthlySpend:4200,issuer:'ICICI Bank'},
{cardId:'3',cardNumber:'**** **** **** 9012',cardHolderName:'John Doe',cardType:'Amex',creditLimit:100000,availableCredit:85000,outstandingAmount:15000,status:'Active',expiryDate:'03/27',monthlySpend:12300,issuer:'American Express'},
{cardId:'4',cardNumber:'**** **** **** 3456',cardHolderName:'John Doe',cardType:'Visa',creditLimit:40000,availableCredit:30000,outstandingAmount:10000,status:'Active',expiryDate:'09/25',monthlySpend:5600,issuer:'SBI Card'},
{cardId:'5',cardNumber:'**** **** **** 7890',cardHolderName:'John Doe',cardType:'MasterCard',creditLimit:25000,availableCredit:20000,outstandingAmount:5000,status:'Blocked',expiryDate:'01/24',monthlySpend:0,issuer:'Axis Bank'}
];
service.fetchCards=function(){
const deferred=$q.defer();
setTimeout(function(){
deferred.resolve(angular.copy(mockCards));
},300);
return deferred.promise;
};
service.fetchCardSummary=function(){
const deferred=$q.defer();
setTimeout(function(){
const summary=mockCards.map(function(card){
return{
cardId:card.cardId,
monthlySpend:card.monthlySpend,
creditLimit:card.creditLimit,
availableCredit:card.availableCredit,
outstandingAmount:card.outstandingAmount
};
});
deferred.resolve(summary);
},300);
return deferred.promise;
};
service.fetchCardById=function(cardId){
const deferred=$q.defer();
setTimeout(function(){
const card=mockCards.find(function(c){return c.cardId===cardId;});
if(card){
deferred.resolve(angular.copy(card));
}else{
deferred.reject('Card not found');
}
},200);
return deferred.promise;
};
}]);
})();