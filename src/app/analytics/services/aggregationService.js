(function(){
'use strict';
angular.module('analyticsModule')
.service('aggregationService',[function(){
var self=this;
self.computeCategorySpend=function(transactions){
var categoryTotals={};
transactions.forEach(function(txn){
var cat=txn.category||'Miscellaneous';
if(!categoryTotals[cat]){
categoryTotals[cat]={category:cat,totalSpend:0,transactionCount:0};
}
categoryTotals[cat].totalSpend+=txn.amount;
categoryTotals[cat].transactionCount++;
});
var totalSpend=transactions.reduce(function(sum,txn){return sum+txn.amount;},0);
var result=Object.keys(categoryTotals).map(function(cat){
var item=categoryTotals[cat];
item.percentage=totalSpend>0?(item.totalSpend/totalSpend)*100:0;
return item;
});
return result;
};
self.computeMonthlyTrends=function(transactions){
var monthlyTotals={};
transactions.forEach(function(txn){
var date=new Date(txn.transactionDate);
var monthKey=date.getFullYear()+'-'+(date.getMonth()+1<10?'0':'')+(date.getMonth()+1);
if(!monthlyTotals[monthKey]){
monthlyTotals[monthKey]={month:monthKey,totalSpend:0,transactionCount:0};
}
monthlyTotals[monthKey].totalSpend+=txn.amount;
monthlyTotals[monthKey].transactionCount++;
});
var result=Object.keys(monthlyTotals).map(function(key){return monthlyTotals[key];});
result.sort(function(a,b){return a.month.localeCompare(b.month);});
return result;
};
self.computeCardSpend=function(transactions,cards){
var cardTotals={};
transactions.forEach(function(txn){
if(!cardTotals[txn.cardId]){
var card=cards.find(function(c){return c.cardId===txn.cardId;})||{cardId:txn.cardId,cardName:'Unknown'};
cardTotals[txn.cardId]={cardId:txn.cardId,cardName:card.cardName,totalSpend:0,categoryBreakdown:{}};
}
cardTotals[txn.cardId].totalSpend+=txn.amount;
var cat=txn.category||'Miscellaneous';
if(!cardTotals[txn.cardId].categoryBreakdown[cat]){
cardTotals[txn.cardId].categoryBreakdown[cat]={category:cat,totalSpend:0,transactionCount:0};
}
cardTotals[txn.cardId].categoryBreakdown[cat].totalSpend+=txn.amount;
cardTotals[txn.cardId].categoryBreakdown[cat].transactionCount++;
});
var result=Object.keys(cardTotals).map(function(cardId){
var item=cardTotals[cardId];
item.categoryBreakdown=Object.keys(item.categoryBreakdown).map(function(cat){return item.categoryBreakdown[cat];});
return item;
});
return result;
};
}]);
})();