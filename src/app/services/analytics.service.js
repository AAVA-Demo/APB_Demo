(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsService',['TransactionDataFactory','$q',function(TransactionDataFactory,$q){
var cachedData=null;
this.getAnalyticsData=function(){
var deferred=$q.defer();
if(cachedData){
deferred.resolve(cachedData);
return deferred.promise;}
var endDate=new Date();
var startDate=new Date();
startDate.setMonth(startDate.getMonth()-12);
TransactionDataFactory.getTransactions({startDate:startDate,endDate:endDate}).then(function(transactions){
var monthlyTrend=aggregateByMonth(transactions);
var categoryWiseSpend=aggregateByCategory(transactions);
var analyticsData={monthlyTrend:monthlyTrend,categoryWiseSpend:categoryWiseSpend,timeRange:{startDate:startDate,endDate:endDate}};
cachedData=analyticsData;
deferred.resolve(analyticsData);},function(error){
deferred.reject(error);});
return deferred.promise;};
function aggregateByMonth(transactions){
var monthMap={};
transactions.forEach(function(txn){
var month=new Date(txn.transactionDate).toISOString().substring(0,7);
if(!monthMap[month])monthMap[month]=0;
monthMap[month]+=txn.amount;});
return Object.keys(monthMap).sort().map(function(month){
return{month:month,totalSpend:monthMap[month]};});}
function aggregateByCategory(transactions){
var categoryMap={};
transactions.forEach(function(txn){
if(!categoryMap[txn.category])categoryMap[txn.category]=0;
categoryMap[txn.category]+=txn.amount;});
return Object.keys(categoryMap).map(function(category){
return{category:category,amount:categoryMap[category]};});}
this.invalidateCache=function(){
cachedData=null;};
}]);
})();