(function(){
'use strict';
angular.module('creditCardApp').factory('cardDataApiFactory',['$http','$q','authService',function($http,$q,authService){
const mockCards=[
{cardId:'c1',cardNumber:'**** **** **** 1234',cardHolderName:'John Doe',cardType:'Visa',issuer:'Bank A',creditLimit:50000,availableCredit:35000,outstandingBalance:15000,currentMonthSpend:8500,status:'Active',expiryDate:new Date('2026-12-31')},
{cardId:'c2',cardNumber:'**** **** **** 5678',cardHolderName:'John Doe',cardType:'MasterCard',issuer:'Bank B',creditLimit:30000,availableCredit:22000,outstandingBalance:8000,currentMonthSpend:4200,status:'Active',expiryDate:new Date('2025-08-31')},
{cardId:'c3',cardNumber:'**** **** **** 9012',cardHolderName:'John Doe',cardType:'Amex',issuer:'Bank C',creditLimit:70000,availableCredit:60000,outstandingBalance:10000,currentMonthSpend:3800,status:'Active',expiryDate:new Date('2027-03-31')}
];
const mockTransactions=[
{transactionId:'t1',cardId:'c1',amount:1500,category:'Food & Dining',merchantName:'Restaurant ABC',transactionDate:new Date('2024-12-01'),description:'Dinner'},
{transactionId:'t2',cardId:'c1',amount:3000,category:'Fuel',merchantName:'Gas Station XYZ',transactionDate:new Date('2024-12-05'),description:'Fuel'},
{transactionId:'t3',cardId:'c1',amount:4000,category:'Shopping',merchantName:'Mall Store',transactionDate:new Date('2024-12-10'),description:'Shopping'},
{transactionId:'t4',cardId:'c2',amount:2200,category:'Travel',merchantName:'Airline',transactionDate:new Date('2024-12-02'),description:'Flight'},
{transactionId:'t5',cardId:'c2',amount:2000,category:'Entertainment',merchantName:'Cinema',transactionDate:new Date('2024-12-08'),description:'Movie'},
{transactionId:'t6',cardId:'c3',amount:1800,category:'Utilities',merchantName:'Electric Company',transactionDate:new Date('2024-12-03'),description:'Bill'},
{transactionId:'t7',cardId:'c3',amount:2000,category:'Healthcare',merchantName:'Hospital',transactionDate:new Date('2024-12-07'),description:'Checkup'},
{transactionId:'t8',cardId:'c1',amount:2500,category:'Food & Dining',merchantName:'Cafe DEF',transactionDate:new Date('2024-11-15'),description:'Lunch'},
{transactionId:'t9',cardId:'c2',amount:1500,category:'Shopping',merchantName:'Online Store',transactionDate:new Date('2024-11-20'),description:'Shopping'},
{transactionId:'t10',cardId:'c3',amount:3000,category:'Education',merchantName:'University',transactionDate:new Date('2024-11-25'),description:'Course Fee'}
];
return{
getAllCards:function(){
return $q.resolve(angular.copy(mockCards));
},
getTransactions:function(cardId){
if(cardId){
return $q.resolve(angular.copy(mockTransactions.filter(t=>t.cardId===cardId)));
}
return $q.resolve(angular.copy(mockTransactions));
}
};
}]);
})();