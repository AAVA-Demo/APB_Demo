(function(){
'use strict';
angular.module('app.cardManagement').factory('SpendAnalysisFactory',[function(){
var factory={};
factory.analyzeSpendByCard=function(cards){
var summaries={};
cards.forEach(function(card){
summaries[card.cardId]={cardId:card.cardId,monthlySpend:card.currentMonthSpend||0,transactionCount:0,topCategory:'N/A',lastTransactionDate:null};
});
return summaries;
};
factory.analyzeCardSpend=function(card,transactions){
var categoryTotals={};
var totalSpend=0;
var transactionCount=transactions.length;
transactions.forEach(function(txn){
var cat=txn.category||'Miscellaneous';
if(!categoryTotals[cat]){
categoryTotals[cat]=0;
}
categoryTotals[cat]+=txn.amount;
totalSpend+=txn.amount;
});
var topCategory='N/A';
var maxAmount=0;
for(var cat in categoryTotals){
if(categoryTotals[cat]>maxAmount){
maxAmount=categoryTotals[cat];
topCategory=cat;
}
}
var monthlyBreakdown={};
transactions.forEach(function(txn){
var month=new Date(txn.date).toISOString().substring(0,7);
if(!monthlyBreakdown[month]){
monthlyBreakdown[month]=0;
}
monthlyBreakdown[month]+=txn.amount;
});
return{cardId:card.cardId,totalSpend:totalSpend,transactionCount:transactionCount,topCategory:topCategory,categoryBreakdown:categoryTotals,monthlyBreakdown:monthlyBreakdown};
};
return factory;
}]);
})();