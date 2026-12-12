(function(){
'use strict';
angular.module('creditCardApp').service('creditCardService',['apiService','$q',function(apiService,$q){
const mockCards=[{cardId:'CC001',cardNumber:'**** **** **** 1234',cardType:'Visa',bankName:'Chase Bank',creditLimit:10000,outstandingAmount:2500,availableCredit:7500,monthlySpend:1200,expiryDate:'12/2025'},{cardId:'CC002',cardNumber:'**** **** **** 5678',cardType:'Mastercard',bankName:'Citibank',creditLimit:15000,outstandingAmount:5000,availableCredit:10000,monthlySpend:2300,expiryDate:'06/2026'},{cardId:'CC003',cardNumber:'**** **** **** 9012',cardType:'Amex',bankName:'American Express',creditLimit:20000,outstandingAmount:8000,availableCredit:12000,monthlySpend:3500,expiryDate:'09/2027'}];
this.getAllCards=function(){
const deferred=$q.defer();
setTimeout(function(){
deferred.resolve(mockCards);
},300);
return deferred.promise;
};
}]);
})();