(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataFactory',['$http','$q','AuthService',function($http,$q,AuthService){
var factory={};
factory.fetchAllCards=function(){
var deferred=$q.defer();
var mockData=[
{cardId:'1',cardNumber:'**** **** **** 1234',cardHolderName:'John Doe',creditLimit:50000,outstandingAmount:15000,availableCredit:35000,monthlySpend:8000},
{cardId:'2',cardNumber:'**** **** **** 5678',cardHolderName:'John Doe',creditLimit:30000,outstandingAmount:5000,availableCredit:25000,monthlySpend:3000},
{cardId:'3',cardNumber:'**** **** **** 9012',cardHolderName:'John Doe',creditLimit:20000,outstandingAmount:2000,availableCredit:18000,monthlySpend:1500}
];
setTimeout(function(){
deferred.resolve(mockData);
},300);
return deferred.promise;
};
return factory;
}]);
})();