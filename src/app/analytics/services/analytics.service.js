(function(){
'use strict';
angular.module('analyticsModule')
.service('AnalyticsService',['TransactionDataFactory','AnalyticsEngineFactory','CreditCardDataFactory','$q',function(TransactionDataFactory,AnalyticsEngineFactory,CreditCardDataFactory,$q){
var self=this;
var cachedTransactions=null;
this.getAnalyticsSummary=function(dateRange){
return $q.all({
transactions:TransactionDataFactory.fetchTransactions(dateRange),
categorySummary:AnalyticsEngineFactory.getCategorySummary(dateRange)
}).then(function(results){
cachedTransactions=results.transactions;
var totalSpend=0;
var transactionCount=results.transactions.length;
angular.forEach(results.categorySummary,function(cat){
totalSpend+=cat.totalSpend;
});
var topCategory=results.categorySummary.reduce(function(max,cat){
return cat.totalSpend>max.totalSpend?cat:max;
},{totalSpend:0});
return{
totalSpend:totalSpend,
categoryBreakdown:results.categorySummary,
topCategory:topCategory.category,
transactionCount:transactionCount,
dateRange:dateRange||{startDate:new Date(Date.now()-30*24*60*60*1000),endDate:new Date()}
};
});
};
this.filterTransactionsByCategory=function(category){
if(!cachedTransactions)return[];
return cachedTransactions.filter(function(txn){
return txn.category===category;
});
};
}]);
})();