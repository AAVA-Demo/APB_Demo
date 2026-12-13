(function(){
'use strict';
angular.module('creditCardApp').service('TransactionDataService',['$http','$q','CardManagementService','CategorizationFactory',function($http,$q,CardManagementService,CategorizationFactory){
var self=this;
self.fetchTransactions=function(page,size){
page=page||1;
size=size||20;
return $http.get('/api/transactions',{params:{page:page,size:size}}).then(function(response){
var transactions=response.data||self.getMockTransactions();
transactions.forEach(function(txn){
txn.category=CategorizationFactory.categorize(txn);
});
return transactions;
},function(error){
return $q.resolve(self.getMockTransactions());
});
};
self.fetchTransactionHistory=function(){
return $http.get('/api/transactions/analytics').then(function(response){
return response.data||self.getMockTransactions();
},function(error){
return $q.resolve(self.getMockTransactions());
});
};
self.getMockTransactions=function(){
return[
{transactionId:'T1',cardId:'1',merchantName:'Starbucks',amount:45.50,transactionDate:new Date('2024-12-01'),category:'Food & Dining',description:'Coffee',status:'Posted'},
{transactionId:'T2',cardId:'1',merchantName:'Shell Gas',amount:60.00,transactionDate:new Date('2024-12-02'),category:'Fuel',description:'Fuel',status:'Posted'},
{transactionId:'T3',cardId:'2',merchantName:'Amazon',amount:120.00,transactionDate:new Date('2024-12-03'),category:'Shopping',description:'Electronics',status:'Posted'},
{transactionId:'T4',cardId:'1',merchantName:'Delta Airlines',amount:450.00,transactionDate:new Date('2024-12-05'),category:'Travel',description:'Flight',status:'Posted'},
{transactionId:'T5',cardId:'2',merchantName:'Netflix',amount:15.99,transactionDate:new Date('2024-12-07'),category:'Entertainment',description:'Subscription',status:'Posted'},
{transactionId:'T6',cardId:'1',merchantName:'Electric Company',amount:85.00,transactionDate:new Date('2024-12-10'),category:'Utilities',description:'Electricity',status:'Posted'},
{transactionId:'T7',cardId:'2',merchantName:'CVS Pharmacy',amount:35.00,transactionDate:new Date('2024-12-12'),category:'Healthcare',description:'Medicine',status:'Posted'},
{transactionId:'T8',cardId:'1',merchantName:'Coursera',amount:49.00,transactionDate:new Date('2024-11-15'),category:'Education',description:'Course',status:'Posted'},
{transactionId:'T9',cardId:'2',merchantName:'Walmart',amount:75.00,transactionDate:new Date('2024-11-20'),category:'Shopping',description:'Groceries',status:'Posted'},
{transactionId:'T10',cardId:'1',merchantName:'Uber',amount:25.00,transactionDate:new Date('2024-11-25'),category:'Travel',description:'Ride',status:'Posted'}
];
};
}]);
})();