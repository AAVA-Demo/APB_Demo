(function(){
'use strict';
angular.module('creditCardApp').service('DashboardService',['CreditCardDataService','DataRepositoryService','$q',function(CreditCardDataService,DataRepositoryService,$q){
var vm=this;
vm.getKPIs=function(){
var deferred=$q.defer();
$q.all([CreditCardDataService.getAllCards(),CreditCardDataService.getTransactions()])
.then(function(results){
var cards=results[0]||[];
var transactions=results[1]||[];
var totalCreditLimit=cards.reduce(function(sum,card){return sum+(card.creditLimit||0);},0);
var outstandingAmount=cards.reduce(function(sum,card){return sum+(card.currentBalance||0);},0);
var availableCredit=totalCreditLimit-outstandingAmount;
var monthlySpend=transactions.reduce(function(sum,txn){return sum+(txn.amount||0);},0);
var kpis={monthlySpend:monthlySpend,totalCreditLimit:totalCreditLimit,availableCredit:availableCredit,outstandingAmount:outstandingAmount,lastUpdated:new Date()};
DataRepositoryService.put('kpis',kpis);
deferred.resolve(kpis);
},function(error){
var cached=DataRepositoryService.get('kpis');
if(cached){deferred.resolve(cached);}else{deferred.reject(error);}
});
return deferred.promise;
};
vm.getSpendingInsights=function(){
var deferred=$q.defer();
CreditCardDataService.getTransactions()
.then(function(transactions){
var categoryMap={};
transactions.forEach(function(txn){
if(!categoryMap[txn.category]){categoryMap[txn.category]={category:txn.category,totalSpend:0,transactionCount:0};}
categoryMap[txn.category].totalSpend+=txn.amount;
categoryMap[txn.category].transactionCount++;
});
var totalSpend=transactions.reduce(function(sum,txn){return sum+txn.amount;},0);
var categoryInsights=Object.values(categoryMap).map(function(cat){
cat.percentage=((cat.totalSpend/totalSpend)*100).toFixed(2);
return cat;
});
var monthlyMap={};
transactions.forEach(function(txn){
var month=new Date(txn.date).toISOString().substring(0,7);
if(!monthlyMap[month]){monthlyMap[month]={month:month,totalSpend:0,categoryBreakdown:{}};}
monthlyMap[month].totalSpend+=txn.amount;
if(!monthlyMap[month].categoryBreakdown[txn.category]){monthlyMap[month].categoryBreakdown[txn.category]={category:txn.category,totalSpend:0,transactionCount:0};}
monthlyMap[month].categoryBreakdown[txn.category].totalSpend+=txn.amount;
monthlyMap[month].categoryBreakdown[txn.category].transactionCount++;
});
var monthlyTrends=Object.values(monthlyMap).map(function(m){
m.categoryBreakdown=Object.values(m.categoryBreakdown);
return m;
});
deferred.resolve({categoryInsights:categoryInsights,monthlyTrends:monthlyTrends});
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();