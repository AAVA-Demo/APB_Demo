(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataFactory',['$http','$q','AuthFactory',function($http,$q,AuthFactory){
var factory={};
var mockCards=[
{cardId:'card1',userId:'user123',cardNumber:'**** **** **** 1234',cardHolderName:'John Doe',cardType:'Visa',creditLimit:50000,availableCredit:35000,outstandingBalance:15000,expiryDate:'12/25',isActive:true,lastUpdated:new Date()},
{cardId:'card2',userId:'user123',cardNumber:'**** **** **** 5678',cardHolderName:'John Doe',cardType:'MasterCard',creditLimit:30000,availableCredit:20000,outstandingBalance:10000,expiryDate:'06/26',isActive:true,lastUpdated:new Date()},
{cardId:'card3',userId:'user123',cardNumber:'**** **** **** 9012',cardHolderName:'John Doe',cardType:'Amex',creditLimit:70000,availableCredit:50000,outstandingBalance:20000,expiryDate:'09/27',isActive:true,lastUpdated:new Date()}
];
factory.getCards=function(){
var deferred=$q.defer();
setTimeout(function(){
deferred.resolve(angular.copy(mockCards));
},300);
return deferred.promise;
};
factory.getCardsByUserId=function(userId){
var deferred=$q.defer();
setTimeout(function(){
var userCards=mockCards.filter(function(card){return card.userId===userId;});
deferred.resolve(angular.copy(userCards));
},500);
return deferred.promise;
};
return factory;
}]);
})();