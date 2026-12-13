(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',['$http','$q',function($http,$q){
var service=this;
var mockTransactions=[
{transactionId:'T001',cardId:'C001',cardName:'Platinum Rewards',amount:1250,transactionDate:new Date('2024-01-28'),merchant:'Amazon',category:'Shopping',transactionType:'Debit',status:'Posted',description:'Online purchase'},
{transactionId:'T002',cardId:'C001',cardName:'Platinum Rewards',amount:3500,transactionDate:new Date('2024-01-27'),merchant:'Hilton Hotels',category:'Travel',transactionType:'Debit',status:'Posted',description:'Hotel booking'},
{transactionId:'T003',cardId:'C002',cardName:'Gold Cashback',amount:850,transactionDate:new Date('2024-01-26'),merchant:'Shell Gas',category:'Fuel',transactionType:'Debit',status:'Posted',description:'Fuel purchase'},
{transactionId:'T004',cardId:'C002',cardName:'Gold Cashback',amount:2200,transactionDate:new Date('2024-01-25'),merchant:'Walmart',category:'Shopping',transactionType:'Debit',status:'Posted',description:'Grocery shopping'},
{transactionId:'T005',cardId:'C003',cardName:'Travel Elite',amount:5500,transactionDate:new Date('2024-01-24'),merchant:'Delta Airlines',category:'Travel',transactionType:'Debit',status:'Posted',description:'Flight tickets'},
{transactionId:'T006',cardId:'C001',cardName:'Platinum Rewards',amount:450,transactionDate:new Date('2024-01-23'),merchant:'Olive Garden',category:'Food & Dining',transactionType:'Debit',status:'Posted',description:'Dinner'},
{transactionId:'T007',cardId:'C003',cardName:'Travel Elite',amount:1200,transactionDate:new Date('2024-01-22'),merchant:'Best Buy',category:'Shopping',transactionType:'Debit',status:'Posted',description:'Electronics'},
{transactionId:'T008',cardId:'C002',cardName:'Gold Cashback',amount:320,transactionDate:new Date('2024-01-21'),merchant:'Starbucks',category:'Food & Dining',transactionType:'Debit',status:'Posted',description:'Coffee'},
{transactionId:'T009',cardId:'C001',cardName:'Platinum Rewards',amount:180,transactionDate:new Date('2024-01-20'),merchant:'Electric Company',category:'Utilities',transactionType:'Debit',status:'Posted',description:'Electricity bill'},
{transactionId:'T010',cardId:'C003',cardName:'Travel Elite',amount:950,transactionDate:new Date('2024-01-19'),merchant:'AMC Theatres',category:'Entertainment',transactionType:'Debit',status:'Posted',description:'Movie tickets'},
{transactionId:'T011',cardId:'C002',cardName:'Gold Cashback',amount:2500,transactionDate:new Date('2024-01-18'),merchant:'City Hospital',category:'Healthcare',transactionType:'Debit',status:'Posted',description:'Medical consultation'},
{transactionId:'T012',cardId:'C001',cardName:'Platinum Rewards',amount:1800,transactionDate:new Date('2024-01-17'),merchant:'University',category:'Education',transactionType:'Debit',status:'Posted',description:'Course fees'},
{transactionId:'T013',cardId:'C003',cardName:'Travel Elite',amount:650,transactionDate:new Date('2024-01-16'),merchant:'Various',category:'Miscellaneous',transactionType:'Debit',status:'Posted',description:'Misc expenses'},
{transactionId:'T014',cardId:'C002',cardName:'Gold Cashback',amount:420,transactionDate:new Date('2024-01-15'),merchant:'BP Gas',category:'Fuel',transactionType:'Debit',status:'Posted',description:'Fuel'},
{transactionId:'T015',cardId:'C001',cardName:'Platinum Rewards',amount:780,transactionDate:new Date('2024-01-14'),merchant:'Target',category:'Shopping',transactionType:'Debit',status:'Pending',description:'Shopping'}
];
service.getTransactions=function(filter){
var deferred=$q.defer();
setTimeout(function(){
var filtered=angular.copy(mockTransactions);
if(filter){
if(filter.cardIds&&filter.cardIds.length>0){
filtered=filtered.filter(function(t){return filter.cardIds.indexOf(t.cardId)!==-1;});
}
if(filter.startDate){
filtered=filtered.filter(function(t){return new Date(t.transactionDate)>=new Date(filter.startDate);});
}
if(filter.endDate){
filtered=filtered.filter(function(t){return new Date(t.transactionDate)<=new Date(filter.endDate);});
}
if(filter.category){
filtered=filtered.filter(function(t){return t.category===filter.category;});
}
if(filter.minAmount!==undefined){
filtered=filtered.filter(function(t){return t.amount>=filter.minAmount;});
}
if(filter.maxAmount!==undefined){
filtered=filtered.filter(function(t){return t.amount<=filter.maxAmount;});
}
}
deferred.resolve(filtered);
},400);
return deferred.promise;
};
service.getTransactionById=function(transactionId){
var deferred=$q.defer();
setTimeout(function(){
var transaction=mockTransactions.find(function(t){return t.transactionId===transactionId;});
if(transaction){
deferred.resolve(angular.copy(transaction));
}else{
deferred.reject('Transaction not found');
}
},200);
return deferred.promise;
};
}]);
})();