(function(){
'use strict';
angular.module('creditCardApp').factory('TrendCalculatorFactory',[function(){
return{
calculateMonthlyTrends:function(categorizedData){
var transactions=categorizedData.transactions;
var monthMap={};
transactions.forEach(function(txn){
var date=new Date(txn.transactionDate);
var monthKey=date.getFullYear()+'-'+String(date.getMonth()+1).padStart(2,'0');
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:{}};
}
monthMap[monthKey].totalSpend+=txn.amount;
var cat=txn.category||'Miscellaneous';
if(!monthMap[monthKey].categoryBreakdown[cat]){
monthMap[monthKey].categoryBreakdown[cat]={category:cat,totalAmount:0,transactionCount:0};
}
monthMap[monthKey].categoryBreakdown[cat].totalAmount+=txn.amount;
monthMap[monthKey].categoryBreakdown[cat].transactionCount++;
});
var trends=[];
for(var key in monthMap){
var breakdown=[];
for(var cat in monthMap[key].categoryBreakdown){
breakdown.push(monthMap[key].categoryBreakdown[cat]);
}
trends.push({
month:monthMap[key].month,
totalSpend:monthMap[key].totalSpend,
categoryBreakdown:breakdown
});
}
trends.sort(function(a,b){
return a.month.localeCompare(b.month);
});
return trends;
}
};
}]);
})();