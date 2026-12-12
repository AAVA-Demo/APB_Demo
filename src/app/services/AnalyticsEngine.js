(function(){
'use strict';
angular.module('creditCardApp').factory('AnalyticsEngine',['CategoryService',function(CategoryService){
return{
aggregateByCategory:function(transactions){
var categoryMap={};
var total=0;
transactions.forEach(function(txn){
if(!categoryMap[txn.category]){
categoryMap[txn.category]=0;
}
categoryMap[txn.category]+=txn.amount;
total+=txn.amount;
});
var breakdown=[];
for(var cat in categoryMap){
breakdown.push({
category:cat,
amount:parseFloat(categoryMap[cat].toFixed(2)),
percentage:parseFloat(((categoryMap[cat]/total)*100).toFixed(2))
});
}
return breakdown;
},
calculateMonthlyTrend:function(transactions){
var monthMap={};
transactions.forEach(function(txn){
var date=new Date(txn.transactionDate);
var monthKey=date.getFullYear()+'-'+String(date.getMonth()+1).padStart(2,'0');
if(!monthMap[monthKey]){
monthMap[monthKey]=0;
}
monthMap[monthKey]+=txn.amount;
});
var trend=[];
for(var month in monthMap){
trend.push({
month:month,
amount:parseFloat(monthMap[month].toFixed(2))
});
}
trend.sort(function(a,b){return a.month.localeCompare(b.month);});
return trend;
}
};
}]);
})();