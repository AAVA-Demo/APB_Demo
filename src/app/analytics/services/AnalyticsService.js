(function(){
'use strict';
angular.module('analytics').service('AnalyticsService',['$http','$q','TransactionDataFactory',function($http,$q,TransactionDataFactory){
const self=this;
self.getSpendingData=function(userId,months){
const deferred=$q.defer();
const mockTransactions=[{transactionId:'txn-001',cardId:'card-001',amount:1200,date:new Date('2023-12-15'),category:'Food & Dining',description:'Restaurant',merchantName:'Olive Garden'},{transactionId:'txn-002',cardId:'card-002',amount:3500,date:new Date('2023-12-20'),category:'Shopping',description:'Electronics',merchantName:'Amazon'},{transactionId:'txn-003',cardId:'card-001',amount:800,date:new Date('2023-11-10'),category:'Fuel',description:'Petrol',merchantName:'Shell'},{transactionId:'txn-004',cardId:'card-003',amount:15000,date:new Date('2023-11-25'),category:'Travel',description:'Flight tickets',merchantName:'IndiGo'},{transactionId:'txn-005',cardId:'card-001',amount:500,date:new Date('2023-10-05'),category:'Entertainment',description:'Movie tickets',merchantName:'PVR'},{transactionId:'txn-006',cardId:'card-002',amount:2000,date:new Date('2023-10-18'),category:'Utilities',description:'Electricity bill',merchantName:'BESCOM'},{transactionId:'txn-007',cardId:'card-004',amount:5000,date:new Date('2023-09-12'),category:'Healthcare',description:'Medical checkup',merchantName:'Apollo Hospital'},{transactionId:'txn-008',cardId:'card-005',amount:8000,date:new Date('2023-09-28'),category:'Education',description:'Course fees',merchantName:'Coursera'},{transactionId:'txn-009',cardId:'card-001',amount:300,date:new Date('2023-08-14'),category:'Miscellaneous',description:'Gifts',merchantName:'Hallmark'},{transactionId:'txn-010',cardId:'card-003',amount:2500,date:new Date('2024-01-10'),category:'Food & Dining',description:'Groceries',merchantName:'BigBasket'}];
const monthlyTrends=[{month:'Jan 2023',totalSpend:8500},{month:'Feb 2023',totalSpend:9200},{month:'Mar 2023',totalSpend:11000},{month:'Apr 2023',totalSpend:7800},{month:'May 2023',totalSpend:10500},{month:'Jun 2023',totalSpend:9800},{month:'Jul 2023',totalSpend:12000},{month:'Aug 2023',totalSpend:8300},{month:'Sep 2023',totalSpend:13000},{month:'Oct 2023',totalSpend:10200},{month:'Nov 2023',totalSpend:16300},{month:'Dec 2023',totalSpend:14700}];
const analyticsData={userId:userId,monthlyTrends:monthlyTrends,transactions:mockTransactions,transactionCount:mockTransactions.length,dateRange:{startDate:new Date('2023-01-01'),endDate:new Date('2023-12-31')}};
TransactionDataFactory.cacheData(userId,analyticsData);
deferred.resolve(analyticsData);
return deferred.promise;
};
}]);
})();