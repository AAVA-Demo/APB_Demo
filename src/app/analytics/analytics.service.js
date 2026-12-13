(function(){
'use strict';
angular.module('analytics').service('AnalyticsService',['$q','TransactionDataFactory','CategoryClassificationService',function($q,TransactionDataFactory,CategoryClassificationService){
this.getSpendingData=function(userId,months){
return TransactionDataFactory.fetchTransactions(userId,months).then(function(transactions){
const categorized=CategoryClassificationService.classifyTransactions(transactions);
const categoryBreakdown={};
const monthlyTrends={};
CategoryClassificationService.getCategories().forEach(function(cat){
categoryBreakdown[cat]=0;
});
categorized.forEach(function(txn){
categoryBreakdown[txn.category]=(categoryBreakdown[txn.category]||0)+txn.amount;
const monthKey=new Date(txn.transactionDate).toISOString().substring(0,7);
monthlyTrends[monthKey]=(monthlyTrends[monthKey]||0)+txn.amount;
});
const totalSpend=categorized.reduce((sum,txn)=>sum+txn.amount,0);
const topCategory=Object.keys(categoryBreakdown).reduce((a,b)=>categoryBreakdown[a]>categoryBreakdown[b]?a:b);
const analytics={userId:userId,totalSpend:totalSpend,transactionCount:categorized.length,topCategory:topCategory};
return{analytics:analytics,categoryBreakdown:categoryBreakdown,monthlyTrends:monthlyTrends};
});
};
}]);
})();