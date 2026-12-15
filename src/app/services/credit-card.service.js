(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardService',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
var vm=this;
var cache=$cacheFactory('creditCardCache');
var mockCards=[{cardId:'card001',userId:'user123',cardNumber:'**** **** **** 1234',cardType:'Visa',cardName:'Visa Platinum',creditLimit:50000,availableCredit:35000,outstandingAmount:15000,expiryDate:'12/2026',status:'Active'},{cardId:'card002',userId:'user123',cardNumber:'**** **** **** 5678',cardType:'MasterCard',cardName:'MasterCard Gold',creditLimit:30000,availableCredit:22000,outstandingAmount:8000,expiryDate:'06/2025',status:'Active'},{cardId:'card003',userId:'user123',cardNumber:'**** **** **** 9012',cardType:'Amex',cardName:'Amex Rewards',creditLimit:70000,availableCredit:50000,outstandingAmount:20000,expiryDate:'09/2027',status:'Active'}];
var mockTransactions=[{transactionId:'txn001',cardId:'card001',amount:1200,category:'Food & Dining',date:'2024-01-15',description:'Restaurant',merchantName:'Fine Dine'},{transactionId:'txn002',cardId:'card001',amount:3500,category:'Shopping',date:'2024-01-20',description:'Electronics',merchantName:'Tech Store'},{transactionId:'txn003',cardId:'card001',amount:800,category:'Fuel',date:'2024-01-22',description:'Gas Station',merchantName:'Shell'},{transactionId:'txn004',cardId:'card002',amount:2200,category:'Travel',date:'2024-01-10',description:'Flight Booking',merchantName:'Airlines'},{transactionId:'txn005',cardId:'card002',amount:1500,category:'Entertainment',date:'2024-01-18',description:'Concert Tickets',merchantName:'Event Hub'},{transactionId:'txn006',cardId:'card003',amount:5000,category:'Healthcare',date:'2024-01-12',description:'Medical Bills',merchantName:'City Hospital'},{transactionId:'txn007',cardId:'card003',amount:3500,category:'Education',date:'2024-01-25',description:'Course Fee',merchantName:'Online Academy'},{transactionId:'txn008',cardId:'card001',amount:600,category:'Utilities',date:'2024-01-28',description:'Electric Bill',merchantName:'Power Co'},{transactionId:'txn009',cardId:'card002',amount:500,category:'Miscellaneous',date:'2024-01-30',description:'Other',merchantName:'General Store'},{transactionId:'txn010',cardId:'card001',amount:2000,category:'Food & Dining',date:'2023-12-15',description:'Restaurant',merchantName:'Cafe'},{transactionId:'txn011',cardId:'card001',amount:4000,category:'Shopping',date:'2023-12-20',description:'Clothing',merchantName:'Fashion Store'},{transactionId:'txn012',cardId:'card002',amount:1800,category:'Fuel',date:'2023-12-10',description:'Gas',merchantName:'BP'},{transactionId:'txn013',cardId:'card003',amount:6000,category:'Travel',date:'2023-11-15',description:'Hotel',merchantName:'Grand Hotel'},{transactionId:'txn014',cardId:'card001',amount:3000,category:'Entertainment',date:'2023-11-20',description:'Movie',merchantName:'Cinema'},{transactionId:'txn015',cardId:'card002',amount:2500,category:'Healthcare',date:'2023-10-10',description:'Pharmacy',merchantName:'MedPlus'}];
vm.getCards=function(userId){
var cacheKey='cards_'+userId;
var cached=cache.get(cacheKey);
if(cached){
return $q.resolve(cached);
}
var deferred=$q.defer();
setTimeout(function(){
var cards=mockCards.filter(function(c){return c.userId===userId;});
cache.put(cacheKey,cards);
deferred.resolve(cards);
},300);
return deferred.promise;
};
vm.getTransactions=function(cardId){
var deferred=$q.defer();
setTimeout(function(){
var txns=mockTransactions.filter(function(t){return t.cardId===cardId;});
deferred.resolve(txns);
},250);
return deferred.promise;
};
}]);
})();