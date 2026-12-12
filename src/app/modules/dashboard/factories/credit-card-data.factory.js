(function(){
'use strict';
angular.module('dashboardModule').factory('CreditCardDataFactory',CreditCardDataFactory);
CreditCardDataFactory.$inject=['$http','$q','API_ENDPOINTS','AuthService'];
function CreditCardDataFactory($http,$q,API_ENDPOINTS,AuthService){
const mockCards=[{cardId:'cc001',cardNumber:'**** **** **** 1234',cardHolderName:'John Doe',cardType:'Visa',creditLimit:10000,availableCredit:7500,outstandingAmount:2500,lastUpdated:new Date()},{cardId:'cc002',cardNumber:'**** **** **** 5678',cardHolderName:'John Doe',cardType:'MasterCard',creditLimit:15000,availableCredit:12000,outstandingAmount:3000,lastUpdated:new Date()},{cardId:'cc003',cardNumber:'**** **** **** 9012',cardHolderName:'John Doe',cardType:'Amex',creditLimit:20000,availableCredit:15000,outstandingAmount:5000,lastUpdated:new Date()}];
const mockMonthlySpend=8500;
return{getAllCards:function(userId){
const deferred=$q.defer();
setTimeout(function(){
deferred.resolve(angular.copy(mockCards));
},300);
return deferred.promise;
},getMonthlySpend:function(userId){
const deferred=$q.defer();
setTimeout(function(){
deferred.resolve(mockMonthlySpend);
},200);
return deferred.promise;
}};
}
})();