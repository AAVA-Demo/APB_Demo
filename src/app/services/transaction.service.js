(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',['$http','$q',function($http,$q){
var self=this;
var mockTransactions=[{transactionId:'t1',cardId:'cc1',amount:150,date:new Date('2024-01-15'),merchant:'Restaurant ABC',category:'Food & Dining',description:'Dinner'},{transactionId:'t2',cardId:'cc1',amount:60,date:new Date('2024-01-16'),merchant:'Gas Station',category:'Fuel',description:'Fuel'},{transactionId:'t3',cardId:'cc2',amount:300,date:new Date('2024-01-17'),merchant:'Mall Store',category:'Shopping',description:'Clothes'},{transactionId:'t4',cardId:'cc2',amount:500,date:new Date('2024-01-18'),merchant:'Airline',category:'Travel',description:'Flight ticket'},{transactionId:'t5',cardId:'cc3',amount:100,date:new Date('2024-01-19'),merchant:'Cinema',category:'Entertainment',description:'Movie tickets'},{transactionId:'t6',cardId:'cc1',amount:80,date:new Date('2024-01-20'),merchant:'Electric Company',category:'Utilities',description:'Electricity bill'},{transactionId:'t7',cardId:'cc2',amount:200,date:new Date('2024-01-21'),merchant:'Hospital',category:'Healthcare',description:'Checkup'},{transactionId:'t8',cardId:'cc3',amount:150,date:new Date('2024-01-22'),merchant:'University',category:'Education',description:'Course fee'},{transactionId:'t9',cardId:'cc1',amount:50,date:new Date('2024-01-23'),merchant:'Other',category:'Miscellaneous',description:'Misc'}];
self.getCardSpend=function(cardId){
var deferred=$q.defer();
var cardTransactions=mockTransactions.filter(function(t){return t.cardId===cardId;});
var total=cardTransactions.reduce(function(sum,t){return sum+t.amount;},0);
setTimeout(function(){deferred.resolve({monthlySpend:total});},200);
return deferred.promise;
};
}]);
})();