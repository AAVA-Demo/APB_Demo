(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataFactory',['$http','$log','$q',function($http,$log,$q){
var factory={};
var mockData=[
{cardId:'1',cardNumber:'****1234',cardType:'Visa',monthlySpend:1250.50,creditLimit:10000,outstandingAmount:3200,availableCredit:6800,lastUpdated:new Date()},
{cardId:'2',cardNumber:'****5678',cardType:'Mastercard',monthlySpend:890.75,creditLimit:15000,outstandingAmount:4500,availableCredit:10500,lastUpdated:new Date()},
{cardId:'3',cardNumber:'****9012',cardType:'Amex',monthlySpend:2100.00,creditLimit:20000,outstandingAmount:8000,availableCredit:12000,lastUpdated:new Date()}
];
factory.getAllCards=function(){
var deferred=$q.defer();
setTimeout(function(){
deferred.resolve(angular.copy(mockData));
},500);
return deferred.promise;
};
return factory;
}]);
})();