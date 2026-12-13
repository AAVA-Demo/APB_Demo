(function(){
'use strict';
angular.module('spendingAnalytics').service('AnalyticsService',['$q','TransactionService','CategoryService',function($q,TransactionService,CategoryService){
this.getCategorySpend=function(filters){
return TransactionService.getTransactions(filters).then(function(transactions){
var classified=CategoryService.classifyTransactions(transactions);
return aggregateByCategory(classified);
});
};
this.getMonthlyTrend=function(filters){
return TransactionService.getTransactions(filters).then(function(transactions){
var classified=CategoryService.classifyTransactions(transactions);
return aggregateByMonth(classified);
});
};
function aggregateByCategory(transactions){
var grouped=_.groupBy(transactions,'category');
var total=_.sumBy(transactions,'amount');
var result=[];
Object.keys(grouped).forEach(function(cat){
var catTransactions=grouped[cat];
var catTotal=_.sumBy(catTransactions,'amount');
result.push({
category:cat,
totalSpend:catTotal,
transactionCount:catTransactions.length,
percentage:total>0?(catTotal/total*100):0
});
});
return result;
}
function aggregateByMonth(transactions){
var grouped=_.groupBy(transactions,function(t){
var d=new Date(t.date);
return d.getFullYear()+'-'+(d.getMonth()+1).toString().padStart(2,'0');
});
var result=[];
Object.keys(grouped).sort().forEach(function(month){
var monthTransactions=grouped[month];
var totalSpend=_.sumBy(monthTransactions,'amount');
var categoryBreakdown=aggregateByCategory(monthTransactions);
result.push({
month:month,
totalSpend:totalSpend,
categoryBreakdown:categoryBreakdown
});
});
return result;
}
}]);
})();