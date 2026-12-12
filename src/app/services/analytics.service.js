(function(){
'use strict';
angular.module('creditCardApp')
.service('AnalyticsService',['TrendCalculatorFactory',function(TrendCalculatorFactory){
const self=this;
self.aggregateByCategory=function(transactions){
const categoryMap=new Map();
transactions.forEach(function(txn){
if(!categoryMap.has(txn.category)){
categoryMap.set(txn.category,{category:txn.category,totalAmount:0,transactionCount:0});
}
const cat=categoryMap.get(txn.category);
cat.totalAmount+=txn.amount;
cat.transactionCount++;
});
const total=Array.from(categoryMap.values()).reduce(function(sum,cat){return sum+cat.totalAmount;},0);
return Array.from(categoryMap.values()).map(function(cat){
cat.percentageOfTotal=total>0?(cat.totalAmount/total*100).toFixed(2):0;
return cat;
});
};
self.calculateMonthlyTrends=function(transactions){
return TrendCalculatorFactory.calculateMonthlyTrends(transactions);
};
}]);
})();