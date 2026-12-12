(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardFactory',['$http','$q',function($http,$q){
var factory={};
factory.fetchAllCards=function(){
var deferred=$q.defer();
var mockData=[
{cardId:'1',cardNumber:'**** **** **** 1234',cardType:'Visa',cardHolderName:'John Doe',creditLimit:50000,outstandingAmount:15000,availableCredit:35000,utilizationRate:30,monthlySpendTrend:[{month:'Jan',spend:8000},{month:'Feb',spend:7500}]},
{cardId:'2',cardNumber:'**** **** **** 5678',cardType:'MasterCard',cardHolderName:'John Doe',creditLimit:30000,outstandingAmount:5000,availableCredit:25000,utilizationRate:16.67,monthlySpendTrend:[{month:'Jan',spend:3000},{month:'Feb',spend:3500}]},
{cardId:'3',cardNumber:'**** **** **** 9012',cardType:'Amex',cardHolderName:'John Doe',creditLimit:20000,outstandingAmount:2000,availableCredit:18000,utilizationRate:10,monthlySpendTrend:[{month:'Jan',spend:1500},{month:'Feb',spend:1800}]},
{cardId:'4',cardNumber:'**** **** **** 3456',cardType:'Visa',cardHolderName:'John Doe',creditLimit:40000,outstandingAmount:10000,availableCredit:30000,utilizationRate:25,monthlySpendTrend:[{month:'Jan',spend:5000},{month:'Feb',spend:5500}]},
{cardId:'5',cardNumber:'**** **** **** 7890',cardType:'MasterCard',cardHolderName:'John Doe',creditLimit:25000,outstandingAmount:3000,availableCredit:22000,utilizationRate:12,monthlySpendTrend:[{month:'Jan',spend:2000},{month:'Feb',spend:2200}]}
];
setTimeout(function(){
deferred.resolve(mockData);
},300);
return deferred.promise;
};
return factory;
}]);
})();