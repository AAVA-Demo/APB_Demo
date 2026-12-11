(function(){
'use strict';
angular.module('analytics.module').service('AnalyticsService',['$q','TransactionDataFactory','CategoryService','TrendCalculationService','AuthService',function($q,TransactionDataFactory,CategoryService,TrendCalculationService,AuthService){
var self=this;
self.getCategorySpending=function(period){
return AuthService.verifyUser().then(function(userId){
return TransactionDataFactory.fetchTransactions(userId,period).then(function(transactions){
var categories=CategoryService.getCategories();
var categoryData=[];
var totalSpend=0;
categories.forEach(function(cat){
var catTransactions=transactions.filter(function(t){return t.category===cat;});
var catTotal=catTransactions.reduce(function(sum,t){return sum+t.amount;},0);
totalSpend+=catTotal;
categoryData.push({
category:cat,
totalSpend:catTotal,
transactionCount:catTransactions.length,
percentage:0
});
});
categoryData.forEach(function(cd){
cd.percentage=totalSpend>0?((cd.totalSpend/totalSpend)*100).toFixed(2):0;
});
var trendData=TrendCalculationService.calculateMonthlyTrends(transactions,categories);
return {categoryData:categoryData,trendData:trendData};
});
});
};
}]);
})();