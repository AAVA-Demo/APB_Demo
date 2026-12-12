(function(){
'use strict';
angular.module('creditCardApp').service('AggregationService',['$q',function($q){
var self=this;
self.aggregateByCategory=function(transactions){
var categoryMap={};
transactions.forEach(function(txn){
if(!categoryMap[txn.category]){
categoryMap[txn.category]={category:txn.category,totalAmount:0,transactionCount:0};
}
categoryMap[txn.category].totalAmount+=txn.amount||0;
categoryMap[txn.category].transactionCount++;
});
var result=Object.keys(categoryMap).map(function(key){return categoryMap[key];});
var total=result.reduce(function(sum,item){return sum+item.totalAmount;},0);
result.forEach(function(item){item.percentage=total>0?(item.totalAmount/total)*100:0;});
return result;
};
self.aggregateByMonth=function(transactions){
var monthMap={};
transactions.forEach(function(txn){
var date=new Date(txn.date);
var key=date.getFullYear()+'-'+(date.getMonth()+1);
if(!monthMap[key]){
monthMap[key]={month:(date.getMonth()+1),year:date.getFullYear(),totalSpend:0,categoryBreakdown:{}};
}
monthMap[key].totalSpend+=txn.amount||0;
if(!monthMap[key].categoryBreakdown[txn.category]){
monthMap[key].categoryBreakdown[txn.category]={category:txn.category,totalAmount:0,transactionCount:0};
}
monthMap[key].categoryBreakdown[txn.category].totalAmount+=txn.amount||0;
monthMap[key].categoryBreakdown[txn.category].transactionCount++;
});
var result=Object.keys(monthMap).map(function(key){
var item=monthMap[key];
item.categoryBreakdown=Object.keys(item.categoryBreakdown).map(function(cat){return item.categoryBreakdown[cat];});
return item;
}).sort(function(a,b){return(a.year*100+a.month)-(b.year*100+b.month);});
return result;
};
self.aggregateByCard=function(transactions){
var cardMap={};
transactions.forEach(function(txn){
if(!cardMap[txn.cardId]){
cardMap[txn.cardId]={cardId:txn.cardId,cardName:txn.cardName||'Unknown',totalSpend:0,categoryBreakdown:{}};
}
cardMap[txn.cardId].totalSpend+=txn.amount||0;
if(!cardMap[txn.cardId].categoryBreakdown[txn.category]){
cardMap[txn.cardId].categoryBreakdown[txn.category]={category:txn.category,totalAmount:0,transactionCount:0};
}
cardMap[txn.cardId].categoryBreakdown[txn.category].totalAmount+=txn.amount||0;
cardMap[txn.cardId].categoryBreakdown[txn.category].transactionCount++;
});
var result=Object.keys(cardMap).map(function(key){
var item=cardMap[key];
item.categoryBreakdown=Object.keys(item.categoryBreakdown).map(function(cat){return item.categoryBreakdown[cat];});
return item;
});
return result;
};
}]);
})();