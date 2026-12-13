(function(){
'use strict';
angular.module('spendingAnalytics').service('DataAggregationService',['CategorizationService',function(CategorizationService){
var vm=this;
vm.aggregateByCategory=function(transactions){
var categoryMap={};
var total=0;
transactions.forEach(function(txn){
var cat=CategorizationService.categorizeTransaction(txn);
if(!categoryMap[cat]){
categoryMap[cat]={category:cat,totalAmount:0,transactionCount:0,percentage:0};
}
categoryMap[cat].totalAmount+=txn.amount;
categoryMap[cat].transactionCount++;
total+=txn.amount;
});
var result=[];
for(var cat in categoryMap){
categoryMap[cat].percentage=total>0?Math.round((categoryMap[cat].totalAmount/total)*100):0;
result.push(categoryMap[cat]);
}
return result;
};
vm.aggregateByMonth=function(transactions){
var monthMap={};
transactions.forEach(function(txn){
var date=new Date(txn.transactionDate);
var monthKey=date.getFullYear()+'-'+String(date.getMonth()+1).padStart(2,'0');
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:[],cardBreakdown:[]};
}
monthMap[monthKey].totalSpend+=txn.amount;
});
var result=[];
for(var month in monthMap){
result.push(monthMap[month]);
}
result.sort(function(a,b){return a.month.localeCompare(b.month);});
return result;
};
vm.aggregateByCard=function(transactions,cards){
var cardMap={};
cards.forEach(function(card){
cardMap[card.cardId]={cardId:card.cardId,cardNumber:card.cardNumber,totalSpend:0,categoryBreakdown:[]};
});
transactions.forEach(function(txn){
if(cardMap[txn.cardId]){
cardMap[txn.cardId].totalSpend+=txn.amount;
}
});
var result=[];
for(var cardId in cardMap){
result.push(cardMap[cardId]);
}
return result;
};
}]);
})();