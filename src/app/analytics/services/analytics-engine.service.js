(function(){
'use strict';
angular.module('analyticsModule').service('AnalyticsEngineService',['CategorizationFactory','$q',function(CategorizationFactory,$q){
var self=this;
self.processTransactions=function(transactions){
var categorized=transactions.map(function(txn){
if(!txn.category){txn.category=CategorizationFactory.categorize(txn);}
return txn;
});
var categoryMap={};
var monthMap={};
categorized.forEach(function(txn){
if(!categoryMap[txn.category]){categoryMap[txn.category]={category:txn.category,totalAmount:0,percentage:0,transactionCount:0};}
categoryMap[txn.category].totalAmount+=txn.amount;
categoryMap[txn.category].transactionCount++;
var month=new Date(txn.date).toISOString().substring(0,7);
if(!monthMap[month]){monthMap[month]={month:month,totalSpend:0,categoryBreakdown:{}};}
monthMap[month].totalSpend+=txn.amount;
if(!monthMap[month].categoryBreakdown[txn.category]){monthMap[month].categoryBreakdown[txn.category]=0;}
monthMap[month].categoryBreakdown[txn.category]+=txn.amount;
});
var totalSpend=Object.values(categoryMap).reduce(function(sum,cat){return sum+cat.totalAmount;},0);
Object.values(categoryMap).forEach(function(cat){
cat.percentage=totalSpend>0?(cat.totalAmount/totalSpend)*100:0;
});
return{categorySpending:Object.values(categoryMap),monthlyTrends:Object.values(monthMap)};
};
}]);
})();