(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardRepository',['$http','$q','API_CONFIG','AuthService',function($http,$q,API_CONFIG,AuthService){
var self=this;
var mockCards=[{cardId:'c1',cardNumber:'****1234',cardType:'Visa',cardHolderName:'John Doe',expiryDate:'12/25',creditLimit:10000,currentBalance:3500,availableCredit:6500,outstandingAmount:3500,isActive:true},{cardId:'c2',cardNumber:'****5678',cardType:'MasterCard',cardHolderName:'John Doe',expiryDate:'06/26',creditLimit:15000,currentBalance:5000,availableCredit:10000,outstandingAmount:5000,isActive:true},{cardId:'c3',cardNumber:'****9012',cardType:'Amex',cardHolderName:'John Doe',expiryDate:'09/24',creditLimit:20000,currentBalance:8000,availableCredit:12000,outstandingAmount:8000,isActive:true}];
self.getAllCards=function(userId){
var deferred=$q.defer();
setTimeout(function(){deferred.resolve(angular.copy(mockCards));},300);
return deferred.promise;
};
self.getCardDetails=function(cardId){
var deferred=$q.defer();
var card=mockCards.find(function(c){return c.cardId===cardId;});
setTimeout(function(){deferred.resolve(angular.copy(card));},200);
return deferred.promise;
};
}]);
})();