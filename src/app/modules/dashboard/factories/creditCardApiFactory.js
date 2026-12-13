(function(){
'use strict';
angular.module('creditCardApp').factory('creditCardApiFactory',['$http','$q','authService',function($http,$q,authService){
const API_BASE='/api';
const mockCards=[
{cardId:'c1',cardNumber:'**** **** **** 1234',cardHolderName:'John Doe',cardType:'Visa',issuer:'Bank A',creditLimit:50000,availableCredit:35000,outstandingBalance:15000,currentMonthSpend:8500,status:'Active',expiryDate:new Date('2026-12-31')},
{cardId:'c2',cardNumber:'**** **** **** 5678',cardHolderName:'John Doe',cardType:'MasterCard',issuer:'Bank B',creditLimit:30000,availableCredit:22000,outstandingBalance:8000,currentMonthSpend:4200,status:'Active',expiryDate:new Date('2025-08-31')},
{cardId:'c3',cardNumber:'**** **** **** 9012',cardHolderName:'John Doe',cardType:'Amex',issuer:'Bank C',creditLimit:70000,availableCredit:60000,outstandingBalance:10000,currentMonthSpend:3800,status:'Active',expiryDate:new Date('2027-03-31')}
];
return{
getUserCards:function(){
return $q.resolve(angular.copy(mockCards));
}
};
}]);
})();