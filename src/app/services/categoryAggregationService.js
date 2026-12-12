(function(){
'use strict';
angular.module('creditCardApp').service('categoryAggregationService',['transactionService',function(transactionService){
const CATEGORIES=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
this.getCategorySpendSummary=function(){
return transactionService.getAllTransactions().then(function(transactions){
const categoryMap={};
let totalSpend=0;
CATEGORIES.forEach(function(cat){
categoryMap[cat]={category:cat,totalSpend:0,transactionCount:0,percentage:0};
});
transactions.forEach(function(txn){
const cat=txn.category||'Miscellaneous';
if(!categoryMap[cat]){
categoryMap[cat]={category:cat,totalSpend:0,transactionCount:0,percentage:0};
}
categoryMap[cat].totalSpend+=txn.amount;
categoryMap[cat].transactionCount++;
totalSpend+=txn.amount;
});
Object.keys(categoryMap).forEach(function(cat){
if(totalSpend>0){
categoryMap[cat].percentage=(categoryMap[cat].totalSpend/totalSpend)*100;
}
});
return Object.values(categoryMap).filter(function(cat){
return cat.totalSpend>0;
});
});
};
this.getMonthlyTrends=function(){
return transactionService.getAllTransactions().then(function(transactions){
const monthMap={};
transactions.forEach(function(txn){
const date=new Date(txn.transactionDate);
const monthKey=date.getFullYear()+'-'+(String(date.getMonth()+1).padStart(2,'0'));
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpend:0};
}
monthMap[monthKey].totalSpend+=txn.amount;
});
const trends=Object.values(monthMap).sort(function(a,b){
return a.month.localeCompare(b.month);
});
return trends;
});
};
}]);
})();