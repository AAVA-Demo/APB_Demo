(function(){
'use strict';
angular.module('creditCardApp').factory('CardDataFactory',['$http','$q',function($http,$q){
var factory={};
factory.fetchAllCards=function(){
var deferred=$q.defer();
var mockData=[
{cardId:'1',cardNumber:'**** **** **** 1234',cardType:'Visa',cardHolderName:'John Doe',expiryDate:'12/25',creditLimit:50000,outstandingAmount:15000,availableCredit:35000,currentMonthSpend:8000,status:'Active'},
{cardId:'2',cardNumber:'**** **** **** 5678',cardType:'MasterCard',cardHolderName:'John Doe',expiryDate:'06/26',creditLimit:30000,outstandingAmount:5000,availableCredit:25000,currentMonthSpend:3000,status:'Active'},
{cardId:'3',cardNumber:'**** **** **** 9012',cardType:'Amex',cardHolderName:'John Doe',expiryDate:'09/24',creditLimit:20000,outstandingAmount:2000,availableCredit:18000,currentMonthSpend:1500,status:'Active'}
];
setTimeout(function(){
deferred.resolve(mockData);
},300);
return deferred.promise;
};
return factory;
}]);
})();