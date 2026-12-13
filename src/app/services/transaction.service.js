(function(){
'use strict';
angular.module('app.services').service('TransactionService',TransactionService);
TransactionService.$inject=['$http','$q','AuthService'];
function TransactionService($http,$q,AuthService){
var vm=this;
var mockTransactions=[
{transactionId:'T001',cardId:'CC001',amount:1500,category:'Food & Dining',merchant:'Restaurant ABC',transactionDate:'2024-12-01',description:'Dinner'},
{transactionId:'T002',cardId:'CC001',amount:3000,category:'Fuel',merchant:'Gas Station XYZ',transactionDate:'2024-12-03',description:'Fuel'},
{transactionId:'T003',cardId:'CC002',amount:5000,category:'Shopping',merchant:'Mall Store',transactionDate:'2024-12-05',description:'Clothing'},
{transactionId:'T004',cardId:'CC003',amount:12000,category:'Travel',merchant:'Airline',transactionDate:'2024-12-07',description:'Flight booking'},
{transactionId:'T005',cardId:'CC001',amount:800,category:'Entertainment',merchant:'Cinema',transactionDate:'2024-12-10',description:'Movie tickets'},
{transactionId:'T006',cardId:'CC002',amount:2000,category:'Utilities',merchant:'Electric Company',transactionDate:'2024-12-12',description:'Electricity bill'},
{transactionId:'T007',cardId:'CC003',amount:4500,category:'Healthcare',merchant:'Hospital',transactionDate:'2024-11-15',description:'Medical checkup'},
{transactionId:'T008',cardId:'CC001',amount:6000,category:'Education',merchant:'Online Course',transactionDate:'2024-11-20',description:'Course fee'},
{transactionId:'T009',cardId:'CC002',amount:1200,category:'Miscellaneous',merchant:'Various',transactionDate:'2024-11-25',description:'Misc expenses'},
{transactionId:'T010',cardId:'CC003',amount:2500,category:'Food & Dining',merchant:'Cafe',transactionDate:'2024-11-28',description:'Coffee & snacks'}
];
vm.getCategorizedTransactions=function(params){
var deferred=$q.defer();
setTimeout(function(){
deferred.resolve(angular.copy(mockTransactions));
},400);
return deferred.promise;
};
vm.getMonthlySpend=function(){
var deferred=$q.defer();
setTimeout(function(){
var total=mockTransactions.filter(function(t){
var date=new Date(t.transactionDate);
var now=new Date();
return date.getMonth()===now.getMonth()&&date.getFullYear()===now.getFullYear();
}).reduce(function(sum,t){return sum+t.amount;},0);
deferred.resolve(total);
},300);
return deferred.promise;
};
}
})();