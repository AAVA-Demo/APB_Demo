(function(){
'use strict';
angular.module('analyticsModule').service('AnalyticsService',['TransactionDataFactory','CategoryClassificationService','$q',function(TransactionDataFactory,CategoryClassificationService,$q){
const self=this;
self.getCategorySpending=function(dateRange){
return TransactionDataFactory.getTransactions(dateRange).then(function(transactions){
const categoryMap={};
transactions.forEach(function(t){
const cat=t.category||CategoryClassificationService.classify(t);
if(!categoryMap[cat]){
categoryMap[cat]={category:cat,totalAmount:0,transactionCount:0};
}
categoryMap[cat].totalAmount+=t.amount;
categoryMap[cat].transactionCount++;
});
const total=transactions.reduce(function(sum,t){return sum+t.amount;},0);
const result=Object.keys(categoryMap).map(function(key){
const item=categoryMap[key];
item.percentage=(item.totalAmount/total*100).toFixed(2);
return item;
});
return result;
});
};
self.getMonthlyTrends=function(dateRange){
return TransactionDataFactory.getTransactions(dateRange).then(function(transactions){
const monthMap={};
transactions.forEach(function(t){
const d=new Date(t.transactionDate);
const key=d.getFullYear()+'-'+(d.getMonth()+1);
if(!monthMap[key]){
monthMap[key]={month:(d.getMonth()+1),year:d.getFullYear(),totalSpend:0};
}
monthMap[key].totalSpend+=t.amount;
});
return Object.keys(monthMap).map(function(k){return monthMap[k];});
});
};
}]);
})();