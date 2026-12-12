(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsService',['TransactionDataFactory','CategorizationService','$q',function(TransactionDataFactory,CategorizationService,$q){
this.fetchTransactionData=function(userId,dateRange){
const deferred=$q.defer();
TransactionDataFactory.getTransactions(userId,dateRange).then(function(transactions){
const categorized=CategorizationService.categorizeTransactions(transactions);
const categorySpend={};
const monthlyTrends={};
categorized.forEach(function(t){
if(!categorySpend[t.category]){
categorySpend[t.category]={category:t.category,totalSpend:0,transactionCount:0};
}
categorySpend[t.category].totalSpend+=t.amount;
categorySpend[t.category].transactionCount++;
const monthKey=t.transactionDate.getFullYear()+'-'+String(t.transactionDate.getMonth()+1).padStart(2,'0');
if(!monthlyTrends[monthKey]){
monthlyTrends[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:{}};
}
monthlyTrends[monthKey].totalSpend+=t.amount;
if(!monthlyTrends[monthKey].categoryBreakdown[t.category]){
monthlyTrends[monthKey].categoryBreakdown[t.category]=0;
}
monthlyTrends[monthKey].categoryBreakdown[t.category]+=t.amount;
});
const totalSpend=Object.values(categorySpend).reduce(function(sum,c){return sum+c.totalSpend;},0);
Object.values(categorySpend).forEach(function(c){
c.percentageOfTotal=(c.totalSpend/totalSpend*100).toFixed(2);
});
deferred.resolve({
categorySpend:Object.values(categorySpend),
monthlyTrends:Object.values(monthlyTrends).sort(function(a,b){return a.month.localeCompare(b.month);})
});
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();