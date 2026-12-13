(function(){
'use strict';
angular.module('creditCardDashboard').service('CreditCardDataService',CreditCardDataService);
CreditCardDataService.$inject=['$http','$q','AuthService'];
function CreditCardDataService($http,$q,AuthService){
var vm=this;
var API_BASE='/api';
vm.getAllCards=function(){
var deferred=$q.defer();
var token=AuthService.getToken();
var mockData=[
{cardId:'C001',cardNumber:'****1234',cardHolderName:'John Doe',totalCreditLimit:50000,currentBalance:15000,availableCredit:35000,outstandingAmount:15000,monthlySpend:8500,lastUpdated:new Date()},
{cardId:'C002',cardNumber:'****5678',cardHolderName:'John Doe',totalCreditLimit:30000,currentBalance:5000,availableCredit:25000,outstandingAmount:5000,monthlySpend:3200,lastUpdated:new Date()},
{cardId:'C003',cardNumber:'****9012',cardHolderName:'John Doe',totalCreditLimit:75000,currentBalance:22000,availableCredit:53000,outstandingAmount:22000,monthlySpend:12000,lastUpdated:new Date()}
];
setTimeout(function(){
deferred.resolve(mockData);
},500);
return deferred.promise;
};
}
})();