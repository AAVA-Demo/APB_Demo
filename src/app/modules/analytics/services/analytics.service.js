(function(){
'use strict';
angular.module('analyticsModule').factory('AnalyticsService',[function(){
var service={aggregateByCategory:aggregateByCategory,aggregateByMonth:aggregateByMonth};
return service;
function aggregateByCategory(transactions){
var categoryMap={};
transactions.forEach(function(txn){
if(!categoryMap[txn.category]){
categoryMap[txn.category]=0;
}
categoryMap[txn.category]+=txn.amount;
});
var result=[];
for(var cat in categoryMap){
if(categoryMap.hasOwnProperty(cat)){
result.push({category:cat,totalAmount:categoryMap[cat]});
}
}
return result;
}
function aggregateByMonth(transactions){
var monthMap={};
transactions.forEach(function(txn){
var date=new Date(txn.date);
var monthKey=date.getFullYear()+'-'+String(date.getMonth()+1).padStart(2,'0');
if(!monthMap[monthKey]){
monthMap[monthKey]=0;
}
monthMap[monthKey]+=txn.amount;
});
var result=[];
for(var month in monthMap){
if(monthMap.hasOwnProperty(month)){
result.push({month:month,totalSpend:monthMap[month]});
}
}
result.sort(function(a,b){
return a.month<b.month?-1:1;
});
return result;
}
}]);
})();