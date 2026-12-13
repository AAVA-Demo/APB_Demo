(function(){
'use strict';
angular.module('creditCardApp').service('CardDataService',['$http','$q',function($http,$q){
var service=this;
var mockCards=[
{cardId:'C001',cardName:'Platinum Rewards',cardNumber:'**** **** **** 1234',cardType:'Visa',creditLimit:50000,currentBalance:12500,availableCredit:37500,outstandingAmount:12500,monthlySpend:8200,dueDate:new Date('2024-02-15')},
{cardId:'C002',cardName:'Gold Cashback',cardNumber:'**** **** **** 5678',cardType:'MasterCard',creditLimit:30000,currentBalance:8500,availableCredit:21500,outstandingAmount:8500,monthlySpend:5300,dueDate:new Date('2024-02-20')},
{cardId:'C003',cardName:'Travel Elite',cardNumber:'**** **** **** 9012',cardType:'Amex',creditLimit:75000,currentBalance:22000,availableCredit:53000,outstandingAmount:22000,monthlySpend:14500,dueDate:new Date('2024-02-18')}
];
service.getAllCards=function(){
var deferred=$q.defer();
setTimeout(function(){
deferred.resolve(angular.copy(mockCards));
},300);
return deferred.promise;
};
service.getCardById=function(cardId){
var deferred=$q.defer();
setTimeout(function(){
var card=mockCards.find(function(c){return c.cardId===cardId;});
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