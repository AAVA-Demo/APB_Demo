(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionDataFactory',['$http','$q',function($http,$q){
const API_BASE='/api/transactions';
const cache={};
return{
fetchTransactions:function(dateRange){
const cacheKey=dateRange?JSON.stringify(dateRange):'all';
if(cache[cacheKey]){
return $q.resolve(cache[cacheKey]);
}
const params=dateRange?{startDate:dateRange.start,endDate:dateRange.end}:{};
return $http.get(API_BASE,{params:params}).then(function(response){
const transactions=response.data||[
{transactionId:'t1',cardId:'1',amount:150,category:'Food & Dining',date:'2024-01-15',description:'Restaurant'},
{transactionId:'t2',cardId:'1',amount:60,category:'Fuel',date:'2024-01-18',description:'Gas Station'},
{transactionId:'t3',cardId:'2',amount:200,category:'Shopping',date:'2024-01-20',description:'Online Store'},
{transactionId:'t4',cardId:'1',amount:500,category:'Travel',date:'2024-02-05',description:'Flight Booking'},
{transactionId:'t5',cardId:'3',amount:80,category:'Entertainment',date:'2024-02-10',description:'Movie Tickets'},
{transactionId:'t6',cardId:'2',amount:120,category:'Utilities',date:'2024-02-15',description:'Electric Bill'},
{transactionId:'t7',cardId:'1',amount:300,category:'Healthcare',date:'2024-03-01',description:'Pharmacy'},
{transactionId:'t8',cardId:'3',amount:250,category:'Education',date:'2024-03-10',description:'Online Course'},
{transactionId:'t9',cardId:'2',amount:90,category:'Miscellaneous',date:'2024-03-15',description:'Misc Purchase'},
{transactionId:'t10',cardId:'1',amount:180,category:'Food & Dining',date:'2024-03-20',description:'Cafe'}
];
cache[cacheKey]=transactions;
return transactions;
}).catch(function(error){
console.error('Error fetching transactions:',error);
if(cache[cacheKey]){
return cache[cacheKey];
}
return[];
});
}
};
}]);
})();