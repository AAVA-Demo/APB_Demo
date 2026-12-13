(function(){
'use strict';
angular.module('creditCardApp').service('DataAggregationService',[function(){
var self=this;
self.aggregateByCategory=function(transactions){
var categoryMap={};
var total=0;
transactions.forEach(function(t){
if(!categoryMap[t.category]){
categoryMap[t.category]={category:t.category,totalSpend:0,transactionCount:0};
}
categoryMap[t.category].totalSpend+=t.amount;
categoryMap[t.category].transactionCount++;
total+=t.amount;
});
var result=Object.keys(categoryMap).map(function(key){
var cat=categoryMap[key];
cat.percentageOfTotal=(cat.totalSpend/total*100).toFixed(2);
return cat;
});
return result;
};
self.aggregateByMonth=function(transactions){
var monthMap={};
transactions.forEach(function(t){
var month=t.transactionDate.substring(0,7);
if(!monthMap[month]){
monthMap[month]={month:month,totalSpend:0,categoryBreakdown:{}};
}
monthMap[month].totalSpend+=t.amount;
if(!monthMap[month].categoryBreakdown[t.category]){
monthMap[month].categoryBreakdown[t.category]={category:t.category,totalSpend:0,transactionCount:0};
}
monthMap[month].categoryBreakdown[t.category].totalSpend+=t.amount;
monthMap[month].categoryBreakdown[t.category].transactionCount++;
});
var result=Object.keys(monthMap).map(function(key){
var m=monthMap[key];
m.categoryBreakdown=Object.keys(m.categoryBreakdown).map(function(ck){return m.categoryBreakdown[ck];});
return m;
}).sort(function(a,b){return a.month.localeCompare(b.month);});
return result;
};
}]);
DataAggregationService.$inject=[];
})();