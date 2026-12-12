(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataFactory',['$http','$q','AuthService',function($http,$q,AuthService){
var factory={};
factory.fetchCards=function(userId){
var deferred=$q.defer();
var mockCards=[{cardId:'CC001',cardNumber:'**** **** **** 1234',cardType:'Visa',cardHolderName:'John Doe',creditLimit:50000,currentBalance:12000,availableCredit:38000,status:'Active',expiryDate:new Date('2026-12-31'),lastTransactionDate:new Date('2024-01-15')},{cardId:'CC002',cardNumber:'**** **** **** 5678',cardType:'MasterCard',cardHolderName:'John Doe',creditLimit:30000,currentBalance:8000,availableCredit:22000,status:'Active',expiryDate:new Date('2025-08-31'),lastTransactionDate:new Date('2024-01-14')},{cardId:'CC003',cardNumber:'**** **** **** 9012',cardType:'Amex',cardHolderName:'John Doe',creditLimit:70000,currentBalance:25000,availableCredit:45000,status:'Active',expiryDate:new Date('2027-03-31'),lastTransactionDate:new Date('2024-01-16')}];
deferred.resolve(mockCards);
return deferred.promise;
};
return factory;
}]);
})();