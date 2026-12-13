(function(){
'use strict';
angular.module('creditCardApp')
.service('TransactionDataService',['$http','$q','$filter','$cacheFactory','AuthService',function($http,$q,$filter,$cacheFactory,AuthService){
var cache=$cacheFactory('transactionCache');
var self=this;
var mockTransactions=[
{transactionId:'t1',cardId:'card1',merchantName:'Whole Foods',amount:125.50,transactionDate:new Date('2024-12-01'),category:'Food & Dining',status:'completed'},
{transactionId:'t2',cardId:'card1',merchantName:'Shell Gas',amount:45.00,transactionDate:new Date('2024-12-02'),category:'Fuel',status:'completed'},
{transactionId:'t3',cardId:'card2',merchantName:'Amazon',amount:230.00,transactionDate:new Date('2024-12-03'),category:'Shopping',status:'completed'},
{transactionId:'t4',cardId:'card2',merchantName:'Delta Airlines',amount:450.00,transactionDate:new Date('2024-12-04'),category:'Travel',status:'completed'},
{transactionId:'t5',cardId:'card3',merchantName:'Netflix',amount:15.99,transactionDate:new Date('2024-12-05'),category:'Entertainment',status:'completed'},
{transactionId:'t6',cardId:'card3',merchantName:'Electric Company',amount:120.00,transactionDate:new Date('2024-12-06'),category:'Utilities',status:'completed'},
{transactionId:'t7',cardId:'card1',merchantName:'CVS Pharmacy',amount:35.00,transactionDate:new Date('2024-12-07'),category:'Healthcare',status:'completed'},
{transactionId:'t8',cardId:'card2',merchantName:'Coursera',amount:49.00,transactionDate:new Date('2024-12-08'),category:'Education',status:'completed'},
{transactionId:'t9',cardId:'card3',merchantName:'Target',amount:85.00,transactionDate:new Date('2024-12-09'),category:'Miscellaneous',status:'completed'},
{transactionId:'t10',cardId:'card1',merchantName:'Starbucks',amount:12.50,transactionDate:new Date('2024-12-10'),category:'Food & Dining',status:'completed'},
{transactionId:'t11',cardId:'card2',merchantName:'Chevron',amount:50.00,transactionDate:new Date('2024-11-25'),category:'Fuel',status:'completed'},
{transactionId:'t12',cardId:'card3',merchantName:'Best Buy',amount:320.00,transactionDate:new Date('2024-11-20'),category:'Shopping',status:'completed'},
{transactionId:'t13',cardId:'card1',merchantName:'Uber',amount:28.00,transactionDate:new Date('2024-11-15'),category:'Travel',status:'completed'},
{transactionId:'t14',cardId:'card2',merchantName:'Spotify',amount:9.99,transactionDate:new Date('2024-11-10'),category:'Entertainment',status:'completed'},
{transactionId:'t15',cardId:'card3',merchantName:'Water Bill',amount:45.00,transactionDate:new Date('2024-11-05'),category:'Utilities',status:'completed'}
];
self.getTransactions=function(filters){
var cacheKey='transactions_'+JSON.stringify(filters||{});
var cached=cache.get(cacheKey);
if(cached){
return $q.resolve(cached);
}
var filtered=mockTransactions;
if(filters){
if(filters.cardId){
filtered=filtered.filter(function(t){return t.cardId===filters.cardId;});
}
if(filters.category){
filtered=filtered.filter(function(t){return t.category===filters.category;});
}
if(filters.startDate){
filtered=filtered.filter(function(t){return t.transactionDate>=filters.startDate;});
}
if(filters.endDate){
filtered=filtered.filter(function(t){return t.transactionDate<=filters.endDate;});
}
if(filters.searchTerm){
var term=filters.searchTerm.toLowerCase();
filtered=filtered.filter(function(t){return t.merchantName.toLowerCase().indexOf(term)!==-1;});
}
}
return $q.resolve(filtered).then(function(data){
cache.put(cacheKey,data);
return data;
});
};
self.getMonthlyTransactions=function(){
var now=new Date();
var startOfMonth=new Date(now.getFullYear(),now.getMonth(),1);
return self.getTransactions({startDate:startOfMonth});
};
self.searchTransactions=function(filters){
return self.getTransactions(filters);
};
}]);
})();