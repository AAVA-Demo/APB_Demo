(function(){
'use strict';
angular.module('spendingAnalyticsModule').service('AnalyticsService',AnalyticsService);
AnalyticsService.$inject=['TransactionDataFactory','CategorizationService','SPENDING_CATEGORIES','$q'];
function AnalyticsService(TransactionDataFactory,CategorizationService,SPENDING_CATEGORIES,$q){
this.getSpendingAnalytics=function(userId,dateRange){
const deferred=$q.defer();
TransactionDataFactory.fetchTransactions(userId,dateRange).then(function(transactions){
const categorized=CategorizationService.categorizeTransactions(transactions);
const categoryMap={};
SPENDING_CATEGORIES.forEach(function(cat){
categoryMap[cat.name]={categoryId:cat.id,categoryName:cat.name,totalAmount:0,transactionCount:0,percentage:0};
});
let totalSpend=0;
categorized.forEach(function(txn){
if(categoryMap[txn.category]){
categoryMap[txn.category].totalAmount+=txn.amount;
categoryMap[txn.category].transactionCount++;
totalSpend+=txn.amount;
}
});
const categoryBreakdown=[];
for(let key in categoryMap){
if(categoryMap[key].totalAmount>0){
categoryMap[key].percentage=(categoryMap[key].totalAmount/totalSpend*100).toFixed(2);
categoryBreakdown.push(categoryMap[key]);
}
}
const monthlyTrends=calculateMonthlyTrends(categorized);
deferred.resolve({categoryBreakdown:categoryBreakdown,monthlyTrends:monthlyTrends,totalSpend:totalSpend,transactions:categorized});
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
function calculateMonthlyTrends(transactions){
const monthMap={};
transactions.forEach(function(txn){
const date=new Date(txn.transactionDate);
const monthKey=date.getFullYear()+'-'+(date.getMonth()+1).toString().padStart(2,'0');
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:{}};
}
monthMap[monthKey].totalSpend+=txn.amount;
if(!monthMap[monthKey].categoryBreakdown[txn.category]){
monthMap[monthKey].categoryBreakdown[txn.category]=0;
}
monthMap[monthKey].categoryBreakdown[txn.category]+=txn.amount;
});
const trends=[];
for(let key in monthMap){
trends.push(monthMap[key]);
}
trends.sort(function(a,b){
return a.month.localeCompare(b.month);
});
return trends;
}
}
})();