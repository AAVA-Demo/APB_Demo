(function(){
'use strict';
angular.module('creditCardApp').factory('CardDataApiFactory',['$http','$q',function($http,$q){
var factory={};
factory.getAllCards=function(){
var deferred=$q.defer();
var mockData=[
{cardId:'1',cardNumber:'**** **** **** 1234',creditLimit:50000,outstandingAmount:15000,availableCredit:35000,monthlySpend:8000},
{cardId:'2',cardNumber:'**** **** **** 5678',creditLimit:30000,outstandingAmount:5000,availableCredit:25000,monthlySpend:3000},
{cardId:'3',cardNumber:'**** **** **** 9012',creditLimit:20000,outstandingAmount:2000,availableCredit:18000,monthlySpend:1500}
];
setTimeout(function(){
deferred.resolve(mockData);
},200);
return deferred.promise;
};
return factory;
}]);
})();