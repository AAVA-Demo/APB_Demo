(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsEngineService',['CategoryService',function(CategoryService){
var self=this;
self.computeAnalytics=function(transactions){
var monthlySpendTrend={};
var cardWiseSpend={};
var categoryWiseSpend={};
transactions.forEach(function(txn){
var category=CategoryService.classifyTransaction(txn);
txn.category=category;
var date=new Date(txn.transactionDate);
var monthKey=date.getFullYear()+'-'+(date.getMonth()+1);
monthlySpendTrend[monthKey]=(monthlySpendTrend[monthKey]||0)+txn.amount;
cardWiseSpend[txn.cardId]=(cardWiseSpend[txn.cardId]||0)+txn.amount;
categoryWiseSpend[category]=(categoryWiseSpend[category]||0)+txn.amount;
});
var monthlyArray=[];
for(var month in monthlySpendTrend){
monthlyArray.push({month:month,totalSpend:monthlySpendTrend[month]});
}
monthlyArray.sort(function(a,b){
return a.month.localeCompare(b.month);
});
var cardArray=[];
for(var cardId in cardWiseSpend){
cardArray.push({cardId:cardId,totalSpend:cardWiseSpend[cardId]});
}
var categoryArray=[];
for(var cat in categoryWiseSpend){
categoryArray.push({category:cat,totalSpend:categoryWiseSpend[cat]});
}
return{
monthlySpendTrend:monthlyArray,
cardWiseSpend:cardArray,
categoryWiseSpend:categoryArray,
transactionHistory:transactions
};
};
}]);
})();