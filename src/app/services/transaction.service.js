(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',TransactionService);
TransactionService.$inject=['$http','$q'];
function TransactionService($http,$q){
const API_BASE='/api/transactions';
this.getMonthlyTransactions=function(userId){
const deferred=$q.defer();
$http.get(API_BASE+'/monthly/'+userId).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
this.getTransactionsByCard=function(cardId,dateRange){
const deferred=$q.defer();
const params=dateRange?{params:{from:dateRange.from,to:dateRange.to}}:{};
$http.get(API_BASE+'/card/'+cardId,params).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
this.getTransactions=function(userId,dateRange){
const deferred=$q.defer();
const params=dateRange?{params:{from:dateRange.from,to:dateRange.to}}:{};
$http.get(API_BASE+'/user/'+userId,params).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
this.getMockTransactions=function(){
return[
{transactionId:'T001',cardId:'CC001',amount:1200,category:'Food & Dining',date:new Date('2024-01-15'),description:'Restaurant',merchantName:'Olive Garden'},
{transactionId:'T002',cardId:'CC001',amount:3000,category:'Fuel',date:new Date('2024-01-18'),description:'Gas Station',merchantName:'Shell'},
{transactionId:'T003',cardId:'CC002',amount:5000,category:'Shopping',date:new Date('2024-01-20'),description:'Electronics',merchantName:'Best Buy'},
{transactionId:'T004',cardId:'CC002',amount:800,category:'Entertainment',date:new Date('2024-01-22'),description:'Movie Tickets',merchantName:'AMC Theatres'},
{transactionId:'T005',cardId:'CC003',amount:15000,category:'Travel',date:new Date('2024-01-25'),description:'Flight Booking',merchantName:'Delta Airlines'},
{transactionId:'T006',cardId:'CC003',amount:2000,category:'Utilities',date:new Date('2024-01-28'),description:'Electric Bill',merchantName:'Power Co'},
{transactionId:'T007',cardId:'CC001',amount:1500,category:'Healthcare',date:new Date('2024-01-30'),description:'Pharmacy',merchantName:'CVS'},
{transactionId:'T008',cardId:'CC002',amount:4000,category:'Education',date:new Date('2024-02-02'),description:'Online Course',merchantName:'Udemy'},
{transactionId:'T009',cardId:'CC003',amount:600,category:'Miscellaneous',date:new Date('2024-02-05'),description:'Subscription',merchantName:'Netflix'}
];
};
}
})();