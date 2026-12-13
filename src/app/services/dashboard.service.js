(function(){
'use strict';
angular.module('creditCardApp').service('DashboardService',['CreditCardDataService','TransactionService','DataRepositoryService','$q',function(CreditCardDataService,TransactionService,DataRepositoryService,$q){
var self=this;
self.getKPIs=function(){
var deferred=$q.defer();
$q.all([
CreditCardDataService.getAllCards(),
TransactionService.getMonthlyTransactions()
]).then(function(results){
var cards=results[0];
var transactions=results[1];
var totalCreditLimit=cards.reduce(function(sum,c){return sum+c.creditLimit;},0);
var totalOutstanding=cards.reduce(function(sum,c){return sum+c.currentBalance;},0);
var availableCredit=totalCreditLimit-totalOutstanding;
var monthlySpend=transactions.reduce(function(sum,t){return sum+t.amount;},0);
var kpis={
monthlySpend:monthlySpend.toFixed(2),
totalCreditLimit:totalCreditLimit.toFixed(2),
availableCredit:availableCredit.toFixed(2),
outstandingAmount:totalOutstanding.toFixed(2),
lastUpdated:new Date()
};
DataRepositoryService.put('kpis',kpis);
deferred.resolve(kpis);
},function(error){
var cached=DataRepositoryService.get('kpis');
if(cached){
deferred.resolve(cached);
}else{
deferred.reject(error);
}
});
return deferred.promise;
};
self.getSpendingInsights=function(){
var deferred=$q.defer();
TransactionService.getTransactions(12).then(function(transactions){
var categoryMap={};
transactions.forEach(function(t){
if(!categoryMap[t.category]){
categoryMap[t.category]={category:t.category,totalSpend:0,transactionCount:0};
}
categoryMap[t.category].totalSpend+=t.amount;
categoryMap[t.category].transactionCount++;
});
var totalSpend=transactions.reduce(function(sum,t){return sum+t.amount;},0);
var categoryInsights=Object.keys(categoryMap).map(function(key){
var cat=categoryMap[key];
cat.percentage=((cat.totalSpend/totalSpend)*100).toFixed(2);
return cat;
});
var monthlyMap={};
transactions.forEach(function(t){
var month=t.date.substring(0,7);
if(!monthlyMap[month]){
monthlyMap[month]={month:month,totalSpend:0,categoryBreakdown:{}};
}
monthlyMap[month].totalSpend+=t.amount;
if(!monthlyMap[month].categoryBreakdown[t.category]){
monthlyMap[month].categoryBreakdown[t.category]={category:t.category,totalSpend:0};
}
monthlyMap[month].categoryBreakdown[t.category].totalSpend+=t.amount;
});
var monthlyTrends=Object.keys(monthlyMap).map(function(key){
var m=monthlyMap[key];
m.categoryBreakdown=Object.keys(m.categoryBreakdown).map(function(ck){return m.categoryBreakdown[ck];});
return m;
}).sort(function(a,b){return a.month.localeCompare(b.month);});
deferred.resolve({categoryInsights:categoryInsights,monthlyTrends:monthlyTrends});
});
return deferred.promise;
};
}]);
})();