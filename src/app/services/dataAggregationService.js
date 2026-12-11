(function(){
'use strict';
angular.module('creditCardApp').service('dataAggregationService',[function(){
this.aggregateByCategory=function(transactions){
var categoryMap={};
var total=0;
transactions.forEach(function(t){
if(!categoryMap[t.category]){categoryMap[t.category]={category:t.category,totalAmount:0,transactionCount:0};}
categoryMap[t.category].totalAmount+=t.amount;
categoryMap[t.category].transactionCount++;
total+=t.amount;
});
var result=Object.keys(categoryMap).map(function(key){
var item=categoryMap[key];
item.percentage=total>0?(item.totalAmount/total*100).toFixed(2):0;
return item;
});
return result;
};
this.aggregateByMonth=function(transactions){
var monthMap={};
transactions.forEach(function(t){
var date=new Date(t.date);
var monthKey=date.getFullYear()+'-'+(''+(date.getMonth()+1)).padStart(2,'0');
if(!monthMap[monthKey]){monthMap[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:{}};}
monthMap[monthKey].totalSpend+=t.amount;
if(!monthMap[monthKey].categoryBreakdown[t.category]){monthMap[monthKey].categoryBreakdown[t.category]=0;}
monthMap[monthKey].categoryBreakdown[t.category]+=t.amount;
});
var result=Object.keys(monthMap).sort().map(function(key){
var item=monthMap[key];
item.categoryBreakdown=Object.keys(item.categoryBreakdown).map(function(cat){
return{category:cat,amount:item.categoryBreakdown[cat]};
});
return item;
});
return result;
};
}]);
})();