(function(){
'use strict';
angular.module('analytics.module').service('AggregationService',['$q',function($q){
var self=this;
self.aggregateByCategory=function(transactions){
var categoryMap={};
transactions.forEach(function(txn){
if(!categoryMap[txn.category]){
categoryMap[txn.category]={category:txn.category,amount:0};
}
categoryMap[txn.category].amount+=txn.amount;
});
return Object.keys(categoryMap).map(function(key){return categoryMap[key];});
};
self.aggregateByMonth=function(transactions){
var monthMap={};
transactions.forEach(function(txn){
var month=txn.transactionDate.substring(0,7);
if(!monthMap[month]){
monthMap[month]={month:month,amount:0};
}
monthMap[month].amount+=txn.amount;
});
return Object.keys(monthMap).map(function(key){return monthMap[key];});
};
}]);
})();