(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardFactory',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
var factory={};
factory.getAllCards=function(){
var deferred=$q.defer();
var mockCards=[{cardId:'CC001',cardNumber:'**** **** **** 1234',cardType:'Visa',cardHolderName:'John Doe',creditLimit:50000,availableCredit:35000,outstandingAmount:15000,monthlySpend:8500,status:'Active'},{cardId:'CC002',cardNumber:'**** **** **** 5678',cardType:'MasterCard',cardHolderName:'John Doe',creditLimit:30000,availableCredit:22000,outstandingAmount:8000,monthlySpend:4200,status:'Active'},{cardId:'CC003',cardNumber:'**** **** **** 9012',cardType:'Amex',cardHolderName:'John Doe',creditLimit:70000,availableCredit:50000,outstandingAmount:20000,monthlySpend:12000,status:'Active'}];
deferred.resolve(mockCards);
return deferred.promise;
};
factory.getCardDetails=function(cardIds){
var deferred=$q.defer();
factory.getAllCards().then(function(cards){
var filtered=cards.filter(function(c){return cardIds.indexOf(c.cardId)!==-1;});
deferred.resolve(filtered);
});
return deferred.promise;
};
return factory;
}]);
})();