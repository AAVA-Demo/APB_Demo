(function(){
'use strict';
angular.module('creditCardApp').service('analyticsEngineService',['transactionDataFactory','$q',function(transactionDataFactory,$q){
var self=this;
self.getAnalyticsData=function(months){
var endDate=new Date();
var startDate=new Date();
startDate.setMonth(startDate.getMonth()-months);
return transactionDataFactory.getTransactions(startDate,endDate).then(function(transactions){
var categoryMap={};
var monthlyMap={};
var totalSpend=0;
transactions.forEach(function(t){
totalSpend+=t.amount;
if(!categoryMap[t.category]){
categoryMap[t.category]={category:t.category,totalAmount:0,transactionCount:0,percentage:0};
}
categoryMap[t.category].totalAmount+=t.amount;
categoryMap[t.category].transactionCount++;
var monthKey=t.transactionDate.toISOString().slice(0,7);
if(!monthlyMap[monthKey]){
monthlyMap[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:[]};
}
monthlyMap[monthKey].totalSpend+=t.amount;
});
var categorySpends=Object.values(categoryMap);
categorySpends.forEach(function(c){
c.percentage=(c.totalAmount/totalSpend*100).toFixed(2);
});
var monthlyTrends=Object.values(monthlyMap).sort(function(a,b){
return a.month.localeCompare(b.month);
});
return{
categorySpends:categorySpends,
monthlyTrends:monthlyTrends,
totalSpend:totalSpend,
periodStart:startDate,
periodEnd:endDate
};
});
};
}]);
})();