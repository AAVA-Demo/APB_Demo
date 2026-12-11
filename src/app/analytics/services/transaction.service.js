(function(){
'use strict';
angular.module('analyticsModule').service('TransactionService',['$http','$q',function($http,$q){
const service=this;
const mockTransactions=[
{transactionId:'t1',cardId:'1',amount:1200,category:'Food & Dining',date:'2024-01-15',description:'Restaurant',merchantName:'Olive Garden'},
{transactionId:'t2',cardId:'1',amount:3500,category:'Shopping',date:'2024-01-18',description:'Electronics',merchantName:'Best Buy'},
{transactionId:'t3',cardId:'2',amount:800,category:'Fuel',date:'2024-01-20',description:'Gas Station',merchantName:'Shell'},
{transactionId:'t4',cardId:'1',amount:2500,category:'Travel',date:'2024-01-22',description:'Flight Booking',merchantName:'Airlines'},
{transactionId:'t5',cardId:'3',amount:5000,category:'Shopping',date:'2024-01-25',description:'Clothing',merchantName:'Macys'},
{transactionId:'t6',cardId:'2',amount:1500,category:'Entertainment',date:'2024-02-02',description:'Movie Tickets',merchantName:'AMC'},
{transactionId:'t7',cardId:'1',amount:900,category:'Utilities',date:'2024-02-05',description:'Electric Bill',merchantName:'Power Co'},
{transactionId:'t8',cardId:'3',amount:3200,category:'Healthcare',date:'2024-02-10',description:'Medical',merchantName:'Hospital'},
{transactionId:'t9',cardId:'4',amount:2200,category:'Education',date:'2024-02-12',description:'Course Fee',merchantName:'Udemy'},
{transactionId:'t10',cardId:'1',amount:600,category:'Miscellaneous',date:'2024-02-15',description:'Other',merchantName:'Store'},
{transactionId:'t11',cardId:'2',amount:1100,category:'Food & Dining',date:'2024-03-01',description:'Cafe',merchantName:'Starbucks'},
{transactionId:'t12',cardId:'3',amount:4500,category:'Travel',date:'2024-03-05',description:'Hotel',merchantName:'Marriott'},
{transactionId:'t13',cardId:'1',amount:700,category:'Fuel',date:'2024-03-08',description:'Gas',merchantName:'BP'},
{transactionId:'t14',cardId:'4',amount:1800,category:'Shopping',date:'2024-03-12',description:'Groceries',merchantName:'Walmart'},
{transactionId:'t15',cardId:'2',amount:950,category:'Entertainment',date:'2024-03-18',description:'Concert',merchantName:'Live Nation'}
];
service.fetchCategorizedTransactions=function(){
const deferred=$q.defer();
setTimeout(function(){
deferred.resolve(angular.copy(mockTransactions));
},400);
return deferred.promise;
};
service.fetchTransactions=function(){
return service.fetchCategorizedTransactions();
};
}]);
})();