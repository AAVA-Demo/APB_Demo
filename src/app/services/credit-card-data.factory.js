(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataFactory',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
return{getAllCards:function(){
var deferred=$q.defer();
var mockCards=[{cardId:'card1',cardNumber:'**** **** **** 1234',cardType:'Visa',creditLimit:10000,availableCredit:7500,outstandingBalance:2500},{cardId:'card2',cardNumber:'**** **** **** 5678',cardType:'MasterCard',creditLimit:15000,availableCredit:12000,outstandingBalance:3000},{cardId:'card3',cardNumber:'**** **** **** 9012',cardType:'American Express',creditLimit:20000,availableCredit:18000,outstandingBalance:2000}];
setTimeout(function(){deferred.resolve(mockCards);},150);
return deferred.promise;
}};
}]);
})();