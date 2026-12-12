(function(){
'use strict';
angular.module('creditCardApp').factory('creditCardDataFactory',['$http','$q','$log',function($http,$q,$log){
const API_BASE='/api';
return{
fetchAllCards:function(){
const mockData=[
{cardId:'CC001',cardNumber:'**** 1234',cardType:'Visa',creditLimit:100000,availableCredit:75000,outstandingAmount:25000,monthlySpend:18500},
{cardId:'CC002',cardNumber:'**** 5678',cardType:'MasterCard',creditLimit:150000,availableCredit:120000,outstandingAmount:30000,monthlySpend:22300},
{cardId:'CC003',cardNumber:'**** 9012',cardType:'Amex',creditLimit:200000,availableCredit:180000,outstandingAmount:20000,monthlySpend:15200}
];
return $q.resolve(mockData);
}
};
}]);
})();