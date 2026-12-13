(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
var self=this;
var mockTransactions=[{transactionId:'t1',cardId:'c1',amount:150.50,date:new Date('2024-01-15'),merchantName:'Restaurant ABC',category:'Food & Dining',description:'Dinner'},{transactionId:'t2',cardId:'c1',amount:45.00,date:new Date('2024-01-16'),merchantName:'Gas Station',category:'Fuel',description:'Fuel'},{transactionId:'t3',cardId:'c2',amount:200.00,date:new Date('2024-01-17'),merchantName:'Amazon',category:'Shopping',description:'Electronics'},{transactionId:'t4',cardId:'c2',amount:500.00,date:new Date('2024-01-18'),merchantName:'Airline',category:'Travel',description:'Flight ticket'},{transactionId:'t5',cardId:'c3',amount:80.00,date:new Date('2024-01-19'),merchantName:'Cinema',category:'Entertainment',description:'Movie tickets'},{transactionId:'t6',cardId:'c1',amount:120.00,date:new Date('2024-01-20'),merchantName:'Electric Company',category:'Utilities',description:'Electricity bill'},{transactionId:'t7',cardId:'c2',amount:300.00,date:new Date('2024-01-21'),merchantName:'Hospital',category:'Healthcare',description:'Medical checkup'},{transactionId:'t8',cardId:'c3',amount:1500.00,date:new Date('2024-01-22'),merchantName:'University',category:'Education',description:'Tuition fee'},{transactionId:'t9',cardId:'c1',amount:50.00,date:new Date('2024-01-23'),merchantName:'Store',category:'Miscellaneous',description:'Misc items'},{transactionId:'t10',cardId:'c2',amount:180.00,date:new Date('2024-02-01'),merchantName:'Restaurant XYZ',category:'Food & Dining',description:'Lunch'},{transactionId:'t11',cardId:'c3',amount:60.00,date:new Date('2024-02-02'),merchantName:'Gas Station',category:'Fuel',description:'Fuel'},{transactionId:'t12',cardId:'c1',amount:350.00,date:new Date('2024-02-03'),merchantName:'Mall',category:'Shopping',description:'Clothes'}];
self.fetchTransactions=function(userId,dateRange){
var deferred=$q.defer();
setTimeout(function(){deferred.resolve(angular.copy(mockTransactions));},300);
return deferred.promise;
};
self.getMonthlyTransactions=function(userId){
var deferred=$q.defer();
var currentMonth=new Date().getMonth();
var filtered=mockTransactions.filter(function(t){return new Date(t.date).getMonth()===currentMonth;});
setTimeout(function(){deferred.resolve(angular.copy(filtered));},200);
return deferred.promise;
};
self.getCardSpending=function(cardId){
var deferred=$q.defer();
var cardTransactions=mockTransactions.filter(function(t){return t.cardId===cardId;});
var total=cardTransactions.reduce(function(sum,t){return sum+t.amount;},0);
var spending={cardId:cardId,monthlySpend:total,transactionCount:cardTransactions.length,lastTransactionDate:cardTransactions.length>0?cardTransactions[cardTransactions.length-1].date:null};
setTimeout(function(){deferred.resolve(spending);},200);
return deferred.promise;
};
}]);
})();