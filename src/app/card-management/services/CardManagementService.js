(function(){
'use strict';
angular.module('cardManagement').service('CardManagementService',['$q','CardAPIFactory',function($q,CardAPIFactory){
const self=this;
self.getAllCards=function(userId){
const deferred=$q.defer();
const mockCards=[{cardId:'card-001',cardNumber:'**** **** **** 1234',cardHolderName:'John Doe',cardType:'Visa',issuer:'HDFC Bank',creditLimit:50000,availableCredit:35000,outstandingBalance:15000,monthlySpend:4500,status:'Active',expiryDate:new Date('2026-12-31'),lastTransactionDate:new Date('2024-01-15')},{cardId:'card-002',cardNumber:'**** **** **** 5678',cardHolderName:'John Doe',cardType:'MasterCard',issuer:'ICICI Bank',creditLimit:30000,availableCredit:22000,outstandingBalance:8000,monthlySpend:2800,status:'Active',expiryDate:new Date('2025-08-31'),lastTransactionDate:new Date('2024-01-14')},{cardId:'card-003',cardNumber:'**** **** **** 9012',cardHolderName:'John Doe',cardType:'Amex',issuer:'American Express',creditLimit:40000,availableCredit:28000,outstandingBalance:12000,monthlySpend:3200,status:'Active',expiryDate:new Date('2027-03-31'),lastTransactionDate:new Date('2024-01-13')},{cardId:'card-004',cardNumber:'**** **** **** 3456',cardHolderName:'John Doe',cardType:'Visa',issuer:'SBI Card',creditLimit:20000,availableCredit:10250.50,outstandingBalance:9749.50,monthlySpend:1450.75,status:'Active',expiryDate:new Date('2025-11-30'),lastTransactionDate:new Date('2024-01-12')},{cardId:'card-005',cardNumber:'**** **** **** 7890',cardHolderName:'John Doe',cardType:'MasterCard',issuer:'Axis Bank',creditLimit:10000,availableCredit:3000,outstandingBalance:7000,monthlySpend:500,status:'Active',expiryDate:new Date('2026-06-30'),lastTransactionDate:new Date('2024-01-10')}];
deferred.resolve(mockCards);
return deferred.promise;
};
}]);
})();