(function(){
'use strict';
angular.module('analyticsModule').service('AnalyticsService',['TransactionDataFactory','CategoryClassificationService','$q',function(TransactionDataFactory,CategoryClassificationService,$q){
this.getCategorySpending=function(dateRange){
return TransactionDataFactory.getTransactions(dateRange).then(function(transactions){
const categorized=transactions.map(function(txn){
return Object.assign({},txn,{category:CategoryClassificationService.categorize(txn)});
});
const grouped={};
categorized.forEach(function(txn){
if(!grouped[txn.category]){
grouped[txn.category]={category:txn.category,totalAmount:0,transactionCount:0};
}
grouped[txn.category].totalAmount+=txn.amount;
grouped[txn.category].transactionCount++;
});
const result=Object.values(grouped);
const total=result.reduce(function(sum,item){return sum+item.totalAmount;},0);
result.forEach(function(item){
item.percentage=total>0?(item.totalAmount/total*100):0;
});
return result;
});
};
}]);
})();