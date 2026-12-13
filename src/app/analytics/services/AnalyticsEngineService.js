(function(){
'use strict';
angular.module('app.analytics')
.service('AnalyticsEngineService',['TransactionDataFactory','CategoryClassificationService','$q',function(TransactionDataFactory,CategoryClassificationService,$q){
var self=this;
self.aggregateByCategory=function(transactions){
var categoryMap={};
var total=0;
angular.forEach(transactions,function(txn){
var cat=CategoryClassificationService.classifyTransaction(txn);
if(!categoryMap[cat]){
categoryMap[cat]={category:cat,totalAmount:0,transactionCount:0,percentage:0};
}
categoryMap[cat].totalAmount+=txn.amount;
categoryMap[cat].transactionCount++;
total+=txn.amount;
});
var result=[];
angular.forEach(categoryMap,function(val,key){
val.percentage=total>0?Math.round((val.totalAmount/total)*100*100)/100:0;
result.push(val);
});
return result;
};
self.getMonthlyTrends=function(transactions){
var monthMap={};
angular.forEach(transactions,function(txn){
var date=new Date(txn.transactionDate);
var monthKey=date.getFullYear()+'-'+(date.getMonth()+1<10?'0':'')+(date.getMonth()+1);
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpend:0,categorySpending:[]};
}
monthMap[monthKey].totalSpend+=txn.amount;
});
var result=[];
angular.forEach(monthMap,function(val){
result.push(val);
});
return result.sort(function(a,b){return a.month.localeCompare(b.month);});
};
}]);
})();