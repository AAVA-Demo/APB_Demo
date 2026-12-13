(function(){
'use strict';
angular.module('creditCardApp').service('DataAggregationService',['TransactionDataFactory','CategoryClassificationService','$q',function(TransactionDataFactory,CategoryClassificationService,$q){
this.getSpendingAnalytics=function(period){
var deferred=$q.defer();
var currentDate=new Date();
var startDate=new Date(currentDate.getFullYear(),currentDate.getMonth()-5,1);
var endDate=new Date(currentDate.getFullYear(),currentDate.getMonth()+1,0);
TransactionDataFactory.getTransactions(startDate,endDate).then(function(transactions){
var categorized=CategoryClassificationService.categorizeTransactions(transactions);
var categoryBreakdown={};
var monthlyTrends={};
var totalSpend=0;
categorized.forEach(function(txn){
if(!categoryBreakdown[txn.category]){categoryBreakdown[txn.category]={category:txn.category,amount:0,transactionCount:0};}
categoryBreakdown[txn.category].amount+=txn.amount;
categoryBreakdown[txn.category].transactionCount++;
totalSpend+=txn.amount;
var monthKey=txn.date.getFullYear()+'-'+String(txn.date.getMonth()+1).padStart(2,'0');
if(!monthlyTrends[monthKey]){monthlyTrends[monthKey]={month:monthKey,totalAmount:0,categoryBreakdown:{}};}
monthlyTrends[monthKey].totalAmount+=txn.amount;
if(!monthlyTrends[monthKey].categoryBreakdown[txn.category]){monthlyTrends[monthKey].categoryBreakdown[txn.category]={category:txn.category,amount:0};}
monthlyTrends[monthKey].categoryBreakdown[txn.category].amount+=txn.amount;
});
var categoryArray=Object.values(categoryBreakdown).map(function(cat){
cat.percentage=(cat.amount/totalSpend*100).toFixed(2);
return cat;
});
var monthlyArray=Object.values(monthlyTrends).sort(function(a,b){return a.month.localeCompare(b.month);});
var analytics={categoryBreakdown:categoryArray,monthlyTrends:monthlyArray,totalSpend:totalSpend,period:period||currentDate.getFullYear()+'-'+String(currentDate.getMonth()+1).padStart(2,'0')};
deferred.resolve(analytics);
},function(error){deferred.reject(error);});
return deferred.promise;
};
}]);
})();