(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataFactory',['$http','$q','AuthFactory',function($http,$q,AuthFactory){
var mockCards=[
{cardId:'card001',userId:'user123',cardNumber:'**** **** **** 1234',cardType:'Visa',cardName:'Visa Platinum',creditLimit:50000,availableCredit:35000,outstandingBalance:15000,monthlySpend:8500,lastUpdated:new Date()},
{cardId:'card002',userId:'user123',cardNumber:'**** **** **** 5678',cardType:'MasterCard',cardName:'MasterCard Gold',creditLimit:30000,availableCredit:22000,outstandingBalance:8000,monthlySpend:4200,lastUpdated:new Date()},
{cardId:'card003',userId:'user123',cardNumber:'**** **** **** 9012',cardType:'Amex',cardName:'Amex Blue',creditLimit:40000,availableCredit:30000,outstandingBalance:10000,monthlySpend:5300,lastUpdated:new Date()}
];
return{
getAllCards:function(userId){
var deferred=$q.defer();
setTimeout(function(){
deferred.resolve(angular.copy(mockCards));
},300);
return deferred.promise;
},
getCardById:function(cardId){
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
}
};
}]);
})();