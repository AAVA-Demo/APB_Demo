(function(){
'use strict';
angular.module('creditCardApp.analytics').service('TransactionAnalyticsService',['TransactionDataFactory','CategorizationService','$q',function(TransactionDataFactory,CategorizationService,$q){
const self=this;
self.getSpendingInsights=function(dateRange){
const deferred=$q.defer();
TransactionDataFactory.getTransactions(dateRange).then(function(transactions){
const categorized=CategorizationService.categorizeTransactions(transactions);
const categorySpending={};
const monthlyTrends={};
categorized.forEach(function(txn){
if(!categorySpending[txn.category]){
categorySpending[txn.category]={category:txn.category,totalAmount:0,transactionCount:0,percentage:0};
}
categorySpending[txn.category].totalAmount+=txn.amount;
categorySpending[txn.category].transactionCount++;
const monthKey=new Date(txn.date).toLocaleString('default',{month:'short',year:'numeric'});
if(!monthlyTrends[monthKey]){
monthlyTrends[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:{}};
}
monthlyTrends[monthKey].totalSpend+=txn.amount;
if(!monthlyTrends[monthKey].categoryBreakdown[txn.category]){
monthlyTrends[monthKey].categoryBreakdown[txn.category]={category:txn.category,totalAmount:0,transactionCount:0,percentage:0};
}
monthlyTrends[monthKey].categoryBreakdown[txn.category].totalAmount+=txn.amount;
monthlyTrends[monthKey].categoryBreakdown[txn.category].transactionCount++;
});
const totalSpend=Object.values(categorySpending).reduce((sum,c)=>sum+c.totalAmount,0);
Object.values(categorySpending).forEach(function(cat){
cat.percentage=(cat.totalAmount/totalSpend*100).toFixed(2);
});
const result={
categorySpending:Object.values(categorySpending),
monthlyTrends:Object.values(monthlyTrends).map(function(mt){
return{
month:mt.month,
totalSpend:mt.totalSpend,
categoryBreakdown:Object.values(mt.categoryBreakdown)
};
})
};
deferred.resolve(result);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();