(function(){
'use strict';
angular.module('creditCardApp').factory('AnalyticsEngine',[function(){
function aggregateByCategory(transactions){
var categoryMap={};
transactions.forEach(function(txn){
var cat=txn.category||'Miscellaneous';
if(!categoryMap[cat]){
categoryMap[cat]={category:cat,totalSpend:0,transactionCount:0,monthlyTrend:[]};
}
categoryMap[cat].totalSpend+=txn.amount;
categoryMap[cat].transactionCount++;
});
var insights=Object.keys(categoryMap).map(function(key){return categoryMap[key];});
var total=insights.reduce(function(sum,item){return sum+item.totalSpend;},0);
insights.forEach(function(item){
item.percentageOfTotal=total>0?((item.totalSpend/total)*100).toFixed(2):0;
});
return insights;
}
function calculateCategoryTotals(data){
return aggregateByCategory(data);
}
function filterByCategory(category,transactions){
return transactions.filter(function(txn){return txn.category===category;});
}
function filterByCard(cardId,transactions){
return transactions.filter(function(txn){return txn.cardId===cardId;});
}
return{aggregateByCategory:aggregateByCategory,calculateCategoryTotals:calculateCategoryTotals,filterByCategory:filterByCategory,filterByCard:filterByCard};
}]);
})();