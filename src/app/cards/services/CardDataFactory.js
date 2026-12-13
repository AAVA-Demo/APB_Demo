(function(){
'use strict';
angular.module('app.cards')
.factory('CardDataFactory',['$http','$q','API_CONFIG','AuthService',function($http,$q,API_CONFIG,AuthService){
var factory={};
factory.getCardDetails=function(cardId){
var mockCards={
card001:{cardId:'card001',userId:'user123',cardNumber:'****1234',cardType:'Visa',creditLimit:50000,outstandingAmount:15000,availableCredit:35000,utilization:30,monthlySpend:8500,status:'Active',expiryDate:new Date('2026-12-31'),lastUpdated:new Date()},
card002:{cardId:'card002',userId:'user123',cardNumber:'****5678',cardType:'MasterCard',creditLimit:30000,outstandingAmount:5000,availableCredit:25000,utilization:16.67,monthlySpend:3200,status:'Active',expiryDate:new Date('2027-06-30'),lastUpdated:new Date()},
card003:{cardId:'card003',userId:'user123',cardNumber:'****9012',cardType:'Amex',creditLimit:75000,outstandingAmount:25000,availableCredit:50000,utilization:33.33,monthlySpend:12000,status:'Active',expiryDate:new Date('2025-09-30'),lastUpdated:new Date()}
};
return $q.resolve(mockCards[cardId]||null);
};
factory.getAllCards=function(userId){
var mockCards=[
{cardId:'card001',userId:'user123',cardNumber:'****1234',cardType:'Visa',creditLimit:50000,outstandingAmount:15000,availableCredit:35000,utilization:30,monthlySpend:8500,status:'Active',expiryDate:new Date('2026-12-31'),lastUpdated:new Date()},
{cardId:'card002',userId:'user123',cardNumber:'****5678',cardType:'MasterCard',creditLimit:30000,outstandingAmount:5000,availableCredit:25000,utilization:16.67,monthlySpend:3200,status:'Active',expiryDate:new Date('2027-06-30'),lastUpdated:new Date()},
{cardId:'card003',userId:'user123',cardNumber:'****9012',cardType:'Amex',creditLimit:75000,outstandingAmount:25000,availableCredit:50000,utilization:33.33,monthlySpend:12000,status:'Active',expiryDate:new Date('2025-09-30'),lastUpdated:new Date()}
];
return $q.resolve(mockCards);
};
return factory;
}]);
})();