(function(){
'use strict';
angular.module('creditCardApp').factory('AnalyticsEngine',['TransactionService','$q',function(TransactionService,$q){
var service={aggregateSpendingData:aggregateSpendingData};
return service;
function aggregateSpendingData(transactions){
var categoryBreakdown={};
var monthlyTrends={};
var totalSpent=0;
transactions.forEach(function(txn){
var cat=txn.category||'Miscellaneous';
if(!categoryBreakdown[cat]){
categoryBreakdown[cat]={category:cat,totalSpent:0};
}
categoryBreakdown[cat].totalSpent+=txn.amount;
totalSpent+=txn.amount;
var month=new Date(txn.date).toISOString().substring(0,7);
if(!monthlyTrends[month]){
monthlyTrends[month]={month:month,totalSpent:0};
}
monthlyTrends[month].totalSpent+=txn.amount;
});
var categoryArray=Object.values(categoryBreakdown);
categoryArray.forEach(function(item){
item.percentage=totalSpent>0?(item.totalSpent/totalSpent*100).toFixed(2):0;
});
var monthlyArray=Object.values(monthlyTrends).sort(function(a,b){
return a.month.localeCompare(b.month);
});
return{categoryBreakdown:categoryArray,monthlyTrends:monthlyArray};
}
}]);
})();