(function(){
'use strict';
angular.module('creditCardApp').service('transactionService',['$q',function($q){
const mockTransactions=[{transactionId:'TXN001',cardId:'CC001',cardName:'Chase Visa *1234',amount:45.50,category:'Food & Dining',merchant:'Starbucks',transactionDate:'2024-01-15',description:'Coffee and snacks',status:'Completed'},{transactionId:'TXN002',cardId:'CC002',cardName:'Citibank Mastercard *5678',amount:120.00,category:'Fuel',merchant:'Shell Gas Station',transactionDate:'2024-01-14',description:'Fuel refill',status:'Completed'},{transactionId:'TXN003',cardId:'CC001',cardName:'Chase Visa *1234',amount:250.00,category:'Shopping',merchant:'Amazon',transactionDate:'2024-01-13',description:'Electronics purchase',status:'Completed'},{transactionId:'TXN004',cardId:'CC003',cardName:'Amex *9012',amount:1500.00,category:'Travel',merchant:'Delta Airlines',transactionDate:'2024-01-12',description:'Flight tickets',status:'Completed'},{transactionId:'TXN005',cardId:'CC002',cardName:'Citibank Mastercard *5678',amount:75.00,category:'Entertainment',merchant:'AMC Theaters',transactionDate:'2024-01-11',description:'Movie tickets',status:'Completed'},{transactionId:'TXN006',cardId:'CC001',cardName:'Chase Visa *1234',amount:200.00,category:'Utilities',merchant:'Electric Company',transactionDate:'2024-01-10',description:'Monthly electricity bill',status:'Completed'},{transactionId:'TXN007',cardId:'CC003',cardName:'Amex *9012',amount:350.00,category:'Healthcare',merchant:'City Hospital',transactionDate:'2024-01-09',description:'Medical consultation',status:'Completed'},{transactionId:'TXN008',cardId:'CC002',cardName:'Citibank Mastercard *5678',amount:500.00,category:'Education',merchant:'Online Course Platform',transactionDate:'2024-01-08',description:'Course enrollment',status:'Completed'},{transactionId:'TXN009',cardId:'CC001',cardName:'Chase Visa *1234',amount:30.00,category:'Miscellaneous',merchant:'Local Store',transactionDate:'2024-01-07',description:'General purchase',status:'Completed'},{transactionId:'TXN010',cardId:'CC003',cardName:'Amex *9012',amount:180.00,category:'Food & Dining',merchant:'Fine Dining Restaurant',transactionDate:'2024-01-06',description:'Dinner',status:'Completed'}];
this.getTransactions=function(page,pageSize){
const deferred=$q.defer();
setTimeout(function(){
const start=(page-1)*pageSize;
const end=start+pageSize;
const paginatedTransactions=mockTransactions.slice(start,end);
deferred.resolve({transactions:paginatedTransactions,totalCount:mockTransactions.length,page:page,pageSize:pageSize});
},300);
return deferred.promise;
};
this.getTransactionById=function(id){
const deferred=$q.defer();
setTimeout(function(){
const transaction=mockTransactions.find(t=>t.transactionId===id);
if(transaction){
deferred.resolve(transaction);
}else{
deferred.reject('Transaction not found');
}
},300);
return deferred.promise;
};
this.getAllTransactions=function(){
const deferred=$q.defer();
setTimeout(function(){
deferred.resolve(mockTransactions);
},300);
return deferred.promise;
};
}]);
})();