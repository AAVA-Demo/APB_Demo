(function(){
'use strict';
angular.module('app.dashboard').factory('CreditCardDataFactory',['$http','$q','API_CONFIG','AuthService',function($http,$q,API_CONFIG,AuthService){
const factory={};
factory.fetchAllCards=function(){
const deferred=$q.defer();
const mockCards=[
{cardId:'CC001',cardNumber:'**** **** **** 1234',cardType:'Visa',creditLimit:50000,availableCredit:35000,outstandingAmount:15000,monthlySpend:12000},
{cardId:'CC002',cardNumber:'**** **** **** 5678',cardType:'MasterCard',creditLimit:30000,availableCredit:20000,outstandingAmount:10000,monthlySpend:8000},
{cardId:'CC003',cardNumber:'**** **** **** 9012',cardType:'Amex',creditLimit:70000,availableCredit:50000,outstandingAmount:20000,monthlySpend:15000}
];
deferred.resolve(mockCards);
return deferred.promise;
};
return factory;
}]);
})();