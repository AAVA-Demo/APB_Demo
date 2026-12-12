(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',['$http','$q',function($http,$q){
const API_BASE='/api/transactions';
this.getTransactions=function(page,pageSize,filters){
const deferred=$q.defer();
let url=API_BASE+'?page='+(page||1)+'&size='+(pageSize||20);
if(filters){
if(filters.cardId)url+='&cardId='+filters.cardId;
if(filters.category)url+='&category='+filters.category;
if(filters.startDate)url+='&startDate='+filters.startDate;
if(filters.endDate)url+='&endDate='+filters.endDate;
if(filters.merchant)url+='&merchant='+filters.merchant;
}
$http.get(url).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
this.getTransactionDetail=function(transactionId){
const deferred=$q.defer();
$http.get(API_BASE+'/'+transactionId).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
this.getMockTransactions=function(page,pageSize,filters){
const allTransactions=[
{transactionId:'T001',cardId:'C001',merchantName:'Starbucks',amount:450,transactionDate:'2024-12-10',category:'Food & Dining',description:'Coffee',status:'posted'},
{transactionId:'T002',cardId:'C001',merchantName:'Shell Gas',amount:2500,transactionDate:'2024-12-09',category:'Fuel',description:'Fuel',status:'posted'},
{transactionId:'T003',cardId:'C002',merchantName:'Amazon',amount:3200,transactionDate:'2024-12-08',category:'Shopping',description:'Electronics',status:'posted'},
{transactionId:'T004',cardId:'C003',merchantName:'Delta Airlines',amount:15000,transactionDate:'2024-12-07',category:'Travel',description:'Flight ticket',status:'posted'},
{transactionId:'T005',cardId:'C001',merchantName:'Netflix',amount:799,transactionDate:'2024-12-06',category:'Entertainment',description:'Subscription',status:'posted'},
{transactionId:'T006',cardId:'C002',merchantName:'Electric Company',amount:1200,transactionDate:'2024-12-05',category:'Utilities',description:'Electricity bill',status:'posted'},
{transactionId:'T007',cardId:'C003',merchantName:'Apollo Hospital',amount:5000,transactionDate:'2024-12-04',category:'Healthcare',description:'Consultation',status:'posted'},
{transactionId:'T008',cardId:'C001',merchantName:'Coursera',amount:2999,transactionDate:'2024-12-03',category:'Education',description:'Online course',status:'posted'},
{transactionId:'T009',cardId:'C002',merchantName:'Walmart',amount:1800,transactionDate:'2024-12-02',category:'Shopping',description:'Groceries',status:'posted'},
{transactionId:'T010',cardId:'C003',merchantName:'Uber',amount:350,transactionDate:'2024-12-01',category:'Travel',description:'Cab ride',status:'posted'}
];
let filtered=allTransactions;
if(filters){
if(filters.cardId)filtered=filtered.filter(function(t){return t.cardId===filters.cardId;});
if(filters.category)filtered=filtered.filter(function(t){return t.category===filters.category;});
if(filters.merchant)filtered=filtered.filter(function(t){return t.merchantName.toLowerCase().indexOf(filters.merchant.toLowerCase())!==-1;});
}
const start=(page-1)*pageSize;
const end=start+pageSize;
const paged=filtered.slice(start,end);
return{transactions:paged,pagination:{currentPage:page,pageSize:pageSize,totalRecords:filtered.length,totalPages:Math.ceil(filtered.length/pageSize)}};
};
}]);
})();