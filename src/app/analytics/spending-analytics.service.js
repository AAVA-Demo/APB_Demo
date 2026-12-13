(function(){
'use strict';
angular.module('spendingAnalyticsModule').service('SpendingAnalyticsService',['TransactionApiFactory','TransactionCategorizationService','$q',function(TransactionApiFactory,TransactionCategorizationService,$q){
const self=this;
self.getSpendingData=function(dateRange){
return TransactionApiFactory.getTransactions(dateRange).then(function(transactions){
const categoryMap={};
const monthMap={};
transactions.forEach(function(t){
const cat=t.category||TransactionCategorizationService.categorize(t);
if(!categoryMap[cat]){
categoryMap[cat]={categoryName:cat,totalAmount:0,transactionCount:0};
}
categoryMap[cat].totalAmount+=t.amount;
categoryMap[cat].transactionCount++;
const d=new Date(t.transactionDate);
const mKey=d.getFullYear()+'-'+(d.getMonth()+1);
if(!monthMap[mKey]){
monthMap[mKey]={month:(d.getMonth()+1),year:d.getFullYear(),totalSpend:0};
}
monthMap[mKey].totalSpend+=t.amount;
});
const total=transactions.reduce(function(sum,t){return sum+t.amount;},0);
const categorySpend=Object.keys(categoryMap).map(function(k){
const item=categoryMap[k];
item.percentage=(item.totalAmount/total*100).toFixed(2);
return item;
});
const monthlySpend=Object.keys(monthMap).map(function(k){return monthMap[k];});
return{categorySpend:categorySpend,monthlySpend:monthlySpend};
});
};
}]);
})();