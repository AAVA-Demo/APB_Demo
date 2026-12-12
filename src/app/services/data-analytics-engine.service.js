(function(){
'use strict';
angular.module('creditCardApp').service('DataAnalyticsEngine',[function(){
var vm=this;
vm.aggregate=function(transactions){
var categoryMap={};
var monthMap={};
angular.forEach(transactions,function(txn){
var cat=txn.category||'Miscellaneous';
if(!categoryMap[cat]){categoryMap[cat]={category:cat,amount:0,transactionCount:0};}
categoryMap[cat].amount+=txn.amount;
categoryMap[cat].transactionCount++;
var monthKey=txn.transactionDate.getFullYear()+'-'+String(txn.transactionDate.getMonth()+1).padStart(2,'0');
if(!monthMap[monthKey]){monthMap[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:{}};}
monthMap[monthKey].totalSpend+=txn.amount;
if(!monthMap[monthKey].categoryBreakdown[cat]){monthMap[monthKey].categoryBreakdown[cat]=0;}
monthMap[monthKey].categoryBreakdown[cat]+=txn.amount;
});
var categorySpending=[];
var totalSpend=0;
angular.forEach(categoryMap,function(val){
val.amount=parseFloat(val.amount.toFixed(2));
totalSpend+=val.amount;
categorySpending.push(val);
});
angular.forEach(categorySpending,function(cat){
cat.percentage=parseFloat(((cat.amount/totalSpend)*100).toFixed(2));
});
var monthlyTrends=[];
angular.forEach(monthMap,function(val,key){
val.totalSpend=parseFloat(val.totalSpend.toFixed(2));
var catBreakdown=[];
angular.forEach(val.categoryBreakdown,function(amt,cat){
catBreakdown.push({category:cat,amount:parseFloat(amt.toFixed(2))});
});
val.categoryBreakdown=catBreakdown;
monthlyTrends.push(val);
});
monthlyTrends.sort(function(a,b){return a.month.localeCompare(b.month);});
return{categorySpending:categorySpending,monthlyTrends:monthlyTrends};
};
}]);
})();