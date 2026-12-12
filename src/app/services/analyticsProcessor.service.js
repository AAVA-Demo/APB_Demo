(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsProcessorService',[function(){
this.aggregateByMonth=function(transactions){
var monthMap={};
transactions.forEach(function(t){
var monthKey=t.date.getFullYear()+'-'+(t.date.getMonth()+1).toString().padStart(2,'0');
if(!monthMap[monthKey]){monthMap[monthKey]={month:monthKey,totalSpend:0,transactionCount:0};}
monthMap[monthKey].totalSpend+=t.amount;
monthMap[monthKey].transactionCount++;
});
var result=Object.keys(monthMap).map(function(k){return monthMap[k];});
return result.sort(function(a,b){return a.month.localeCompare(b.month);});
};
this.aggregateByCategory=function(transactions){
var catMap={};
var total=0;
transactions.forEach(function(t){
if(!catMap[t.category]){catMap[t.category]={category:t.category,totalAmount:0,transactionCount:0};}
catMap[t.category].totalAmount+=t.amount;
catMap[t.category].transactionCount++;
total+=t.amount;
});
return Object.keys(catMap).map(function(k){
var item=catMap[k];
item.percentage=((item.totalAmount/total)*100).toFixed(2);
return item;
});
};
}]);
})();