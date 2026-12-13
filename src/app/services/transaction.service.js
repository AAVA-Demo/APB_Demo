(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',['$http','$q',function($http,$q){
const API_BASE='/api/transactions';
this.fetchTransactions=function(userId){
const mockTransactions=[{id:'t1',cardId:'1',amount:150.50,category:'Food & Dining',date:new Date('2024-01-15'),merchant:'Restaurant ABC',description:'Dinner'},{id:'t2',cardId:'1',amount:60.00,category:'Fuel',date:new Date('2024-01-18'),merchant:'Gas Station XYZ',description:'Fuel'},{id:'t3',cardId:'2',amount:200.00,category:'Shopping',date:new Date('2024-01-20'),merchant:'Store 123',description:'Clothing'},{id:'t4',cardId:'2',amount:500.00,category:'Travel',date:new Date('2024-01-22'),merchant:'Airline ABC',description:'Flight'},{id:'t5',cardId:'3',amount:100.00,category:'Entertainment',date:new Date('2024-01-25'),merchant:'Cinema',description:'Movie'},{id:'t6',cardId:'1',amount:80.00,category:'Utilities',date:new Date('2024-02-01'),merchant:'Electric Co',description:'Bill'},{id:'t7',cardId:'2',amount:120.00,category:'Healthcare',date:new Date('2024-02-05'),merchant:'Pharmacy',description:'Medicine'},{id:'t8',cardId:'3',amount:300.00,category:'Education',date:new Date('2024-02-10'),merchant:'University',description:'Course Fee'},{id:'t9',cardId:'1',amount:50.00,category:'Miscellaneous',date:new Date('2024-02-15'),merchant:'Store XYZ',description:'Other'}];
return $q.resolve(mockTransactions);
};
this.fetchMonthlyTransactions=function(userId){
return this.fetchTransactions(userId);
};
this.fetchCardTransactions=function(cardId){
return this.fetchTransactions().then(transactions=>transactions.filter(t=>t.cardId===cardId));
};
this.getMonthlyTransactions=function(userId){
return this.fetchMonthlyTransactions(userId);
};
this.getCardSpending=function(cardId){
return this.fetchCardTransactions(cardId).then(transactions=>{
const monthlySpend=transactions.reduce((sum,t)=>sum+t.amount,0);
return{cardId:cardId,monthlySpend:monthlySpend,yearlySpend:monthlySpend*12,transactionCount:transactions.length,topCategory:transactions[0]?transactions[0].category:'N/A'};
});
};
this.fetchCategorizedTransactions=function(userId,dateRange){
return this.fetchTransactions(userId);
};
this.fetchHistoricalTransactions=function(months){
return this.fetchTransactions();
};
}]);
})();