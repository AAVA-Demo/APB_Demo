(function(){
'use strict';
angular.module('creditCardApp').service('AggregationService',[function(){
var self=this;
self.calculatePercentages=function(categories){
var total=0;
angular.forEach(categories,function(cat){
total+=cat.totalAmount||0;
});
angular.forEach(categories,function(cat){
cat.percentage=total>0?((cat.totalAmount/total)*100).toFixed(2):0;
});
return categories;
};
self.aggregateByMonth=function(transactions){
var monthMap={};
angular.forEach(transactions,function(txn){
var month=new Date(txn.transactionDate).toISOString().substring(0,7);
if(!monthMap[month]){monthMap[month]={month:month,totalSpend:0};}
monthMap[month].totalSpend+=txn.amount||0;
});
return Object.values(monthMap);
};
}]);
})();