(function(){
'use strict';
angular.module('spendingAnalytics').service('AnalyticsService',['$q','TransactionDataService',function($q,TransactionDataService){
var vm=this;
vm.loadAnalytics=function(){
var deferred=$q.defer();
TransactionDataService.getTransactionHistory(12).then(function(response){
var transactions=response.data;
var categorySpending=vm.aggregateByCategory(transactions);
var monthlyTrends=vm.aggregateByMonth(transactions);
var totalSpend=transactions.reduce(function(sum,t){return sum+t.amount;},0);
var analyticsData={
categorySpending:categorySpending,
monthlyTrends:monthlyTrends,
totalSpend:totalSpend,
periodStart:new Date(new Date().setMonth(new Date().getMonth()-12)),
periodEnd:new Date()
};
deferred.resolve(analyticsData);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
vm.aggregateByCategory=function(transactions){
var categoryMap={};
transactions.forEach(function(t){
if(!categoryMap[t.category]){
categoryMap[t.category]={category:t.category,totalAmount:0,transactionCount:0};
}
categoryMap[t.category].totalAmount+=t.amount;
categoryMap[t.category].transactionCount++;
});
var totalAmount=Object.keys(categoryMap).reduce(function(sum,key){return sum+categoryMap[key].totalAmount;},0);
var result=Object.keys(categoryMap).map(function(key){
var item=categoryMap[key];
item.percentage=(item.totalAmount/totalAmount)*100;
return item;
});
return result;
};
vm.aggregateByMonth=function(transactions){
var monthMap={};
transactions.forEach(function(t){
var date=new Date(t.date);
var monthKey=date.getFullYear()+'-'+String(date.getMonth()+1).padStart(2,'0');
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:{}};
}
monthMap[monthKey].totalSpend+=t.amount;
if(!monthMap[monthKey].categoryBreakdown[t.category]){
monthMap[monthKey].categoryBreakdown[t.category]=0;
}
monthMap[monthKey].categoryBreakdown[t.category]+=t.amount;
});
var result=Object.keys(monthMap).sort().map(function(key){
var item=monthMap[key];
item.categoryBreakdown=Object.keys(item.categoryBreakdown).map(function(cat){
return{category:cat,amount:item.categoryBreakdown[cat]};
});
return item;
});
return result;
};
}]);
})();