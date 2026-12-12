(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsEngineService',['TransactionService','$q',function(TransactionService,$q){
this.getSpendingAnalytics=function(dateRange){return TransactionService.fetchTransactions(dateRange).then(function(transactions){var categoryMap={};var monthlyMap={};transactions.forEach(function(txn){if(!categoryMap[txn.category]){categoryMap[txn.category]={category:txn.category,totalAmount:0,transactionCount:0};}
categoryMap[txn.category].totalAmount+=txn.amount;categoryMap[txn.category].transactionCount++;
var monthKey=new Date(txn.transactionDate).toISOString().substring(0,7);if(!monthlyMap[monthKey]){monthlyMap[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:{}};}
monthlyMap[monthKey].totalSpend+=txn.amount;if(!monthlyMap[monthKey].categoryBreakdown[txn.category]){monthlyMap[monthKey].categoryBreakdown[txn.category]=0;}
monthlyMap[monthKey].categoryBreakdown[txn.category]+=txn.amount;});
var totalSpend=transactions.reduce(function(sum,t){return sum+t.amount;},0);var categorySpending=Object.values(categoryMap).map(function(cat){cat.percentage=totalSpend>0?(cat.totalAmount/totalSpend*100).toFixed(2):0;return cat;});var monthlyTrends=Object.values(monthlyMap).sort(function(a,b){return a.month.localeCompare(b.month);});return{categorySpending:categorySpending,monthlyTrends:monthlyTrends,totalSpend:totalSpend,periodStart:dateRange?dateRange.startDate:null,periodEnd:dateRange?dateRange.endDate:null};});
};
this.generateReport=function(dateRange){return this.getSpendingAnalytics(dateRange);};
}]);
})();