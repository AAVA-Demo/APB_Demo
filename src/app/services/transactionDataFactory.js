(function(){
'use strict';
angular.module('creditCardApp')
.factory('transactionDataFactory',['$http','$q',function($http,$q){
var API_BASE='/api/transactions';
var mockTransactions=[
{transactionId:'t1',cardId:'1',cardLastFour:'1234',merchantName:'Starbucks',category:'Food & Dining',amount:25.50,currency:'USD',transactionDate:'2024-01-15T10:30:00Z',status:'posted',description:'Coffee'},
{transactionId:'t2',cardId:'1',cardLastFour:'1234',merchantName:'Shell Gas',category:'Fuel',amount:60.00,currency:'USD',transactionDate:'2024-01-14T08:00:00Z',status:'posted',description:'Fuel'},
{transactionId:'t3',cardId:'2',cardLastFour:'5678',merchantName:'Amazon',category:'Shopping',amount:150.00,currency:'USD',transactionDate:'2024-01-13T14:20:00Z',status:'posted',description:'Electronics'},
{transactionId:'t4',cardId:'2',cardLastFour:'5678',merchantName:'Delta Airlines',category:'Travel',amount:450.00,currency:'USD',transactionDate:'2024-01-12T06:00:00Z',status:'posted',description:'Flight'},
{transactionId:'t5',cardId:'1',cardLastFour:'1234',merchantName:'Netflix',category:'Entertainment',amount:15.99,currency:'USD',transactionDate:'2024-01-11T12:00:00Z',status:'posted',description:'Subscription'},
{transactionId:'t6',cardId:'1',cardLastFour:'1234',merchantName:'Electric Company',category:'Utilities',amount:120.00,currency:'USD',transactionDate:'2024-01-10T09:00:00Z',status:'posted',description:'Electricity Bill'},
{transactionId:'t7',cardId:'2',cardLastFour:'5678',merchantName:'CVS Pharmacy',category:'Healthcare',amount:45.00,currency:'USD',transactionDate:'2024-01-09T16:30:00Z',status:'posted',description:'Medicine'},
{transactionId:'t8',cardId:'1',cardLastFour:'1234',merchantName:'Coursera',category:'Education',amount:49.00,currency:'USD',transactionDate:'2024-01-08T11:00:00Z',status:'posted',description:'Online Course'},
{transactionId:'t9',cardId:'2',cardLastFour:'5678',merchantName:'Target',category:'Shopping',amount:85.00,currency:'USD',transactionDate:'2024-01-07T15:00:00Z',status:'posted',description:'Household Items'},
{transactionId:'t10',cardId:'1',cardLastFour:'1234',merchantName:'Uber',category:'Travel',amount:22.50,currency:'USD',transactionDate:'2024-01-06T18:00:00Z',status:'posted',description:'Ride'},
{transactionId:'t11',cardId:'2',cardLastFour:'5678',merchantName:'Chipotle',category:'Food & Dining',amount:18.75,currency:'USD',transactionDate:'2023-12-28T13:00:00Z',status:'posted',description:'Lunch'},
{transactionId:'t12',cardId:'1',cardLastFour:'1234',merchantName:'BP Gas',category:'Fuel',amount:55.00,currency:'USD',transactionDate:'2023-12-25T10:00:00Z',status:'posted',description:'Fuel'},
{transactionId:'t13',cardId:'2',cardLastFour:'5678',merchantName:'Best Buy',category:'Shopping',amount:320.00,currency:'USD',transactionDate:'2023-12-20T14:00:00Z',status:'posted',description:'Laptop'},
{transactionId:'t14',cardId:'1',cardLastFour:'1234',merchantName:'Spotify',category:'Entertainment',amount:9.99,currency:'USD',transactionDate:'2023-12-15T12:00:00Z',status:'posted',description:'Subscription'},
{transactionId:'t15',cardId:'2',cardLastFour:'5678',merchantName:'Water Company',category:'Utilities',amount:35.00,currency:'USD',transactionDate:'2023-12-10T09:00:00Z',status:'posted',description:'Water Bill'}
];
return{
fetchTransactions:function(filters){
return $http.get(API_BASE,{params:filters}).then(function(response){
var transactions=response.data.transactions||mockTransactions;
if(filters&&filters.cardId){
transactions=transactions.filter(function(t){return t.cardId===filters.cardId;});
}
if(filters&&filters.startDate){
transactions=transactions.filter(function(t){return new Date(t.transactionDate)>=new Date(filters.startDate);});
}
if(filters&&filters.endDate){
transactions=transactions.filter(function(t){return new Date(t.transactionDate)<=new Date(filters.endDate);});
}
return{transactions:transactions,totalCount:transactions.length,pageNumber:1,pageSize:transactions.length};
},function(error){
return $q.resolve({transactions:mockTransactions,totalCount:mockTransactions.length,pageNumber:1,pageSize:mockTransactions.length});
});
},
fetchTransactionDetail:function(transactionId){
return $http.get(API_BASE+'/'+transactionId).then(function(response){
return response.data;
},function(error){
var found=mockTransactions.find(function(t){return t.transactionId===transactionId;});
return found||$q.reject(error);
});
}
};
}]);
})();