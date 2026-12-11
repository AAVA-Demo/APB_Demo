(function(){
'use strict';
angular.module('analyticsModule').service('AnalyticsService',['TransactionDataFactory','CategorizationService','$q',function(TransactionDataFactory,CategorizationService,$q){
var self=this;
this.getSpendingAnalytics=function(startDate,endDate){
return TransactionDataFactory.getTransactions(startDate,endDate).then(function(transactions){
var categorized=CategorizationService.categorizeTransactions(transactions);
var analytics=self.aggregateAnalytics(categorized);
return analytics;
},function(error){
return $q.reject(error);
});
};
this.aggregateAnalytics=function(transactions){
var categoryMap={};
var monthlyMap={};
var totalSpend=0;
transactions.forEach(function(txn){
var cat=txn.category||'Miscellaneous';
if(!categoryMap[cat]){
categoryMap[cat]={category:cat,totalSpend:0,transactionCount:0,percentage:0};
}
categoryMap[cat].totalSpend+=txn.amount||0;
categoryMap[cat].transactionCount++;
totalSpend+=txn.amount||0;
var month=new Date(txn.date).toISOString().substring(0,7);
if(!monthlyMap[month]){
monthlyMap[month]={month:month,totalSpend:0,categoryBreakdown:{}};
}
monthlyMap[month].totalSpend+=txn.amount||0;
if(!monthlyMap[month].categoryBreakdown[cat]){
monthlyMap[month].categoryBreakdown[cat]={category:cat,totalSpend:0,transactionCount:0};
}
monthlyMap[month].categoryBreakdown[cat].totalSpend+=txn.amount||0;
monthlyMap[month].categoryBreakdown[cat].transactionCount++;
});
var currentMonthSpend=[];
for(var cat in categoryMap){
if(categoryMap.hasOwnProperty(cat)){
categoryMap[cat].percentage=totalSpend>0?(categoryMap[cat].totalSpend/totalSpend)*100:0;
currentMonthSpend.push(categoryMap[cat]);
}
}
var monthlyTrends=[];
for(var month in monthlyMap){
if(monthlyMap.hasOwnProperty(month)){
var breakdown=[];
for(var c in monthlyMap[month].categoryBreakdown){
if(monthlyMap[month].categoryBreakdown.hasOwnProperty(c)){
breakdown.push(monthlyMap[month].categoryBreakdown[c]);
}
}
monthlyTrends.push({month:monthlyMap[month].month,totalSpend:monthlyMap[month].totalSpend,categoryBreakdown:breakdown});
}
}
monthlyTrends.sort(function(a,b){return a.month.localeCompare(b.month);});
return{currentMonthSpend:currentMonthSpend,monthlyTrends:monthlyTrends,lastUpdated:new Date()};
};
}]);
})();