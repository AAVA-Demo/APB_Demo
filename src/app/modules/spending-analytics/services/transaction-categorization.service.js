(function(){
'use strict';
angular.module('spendingAnalytics').service('TransactionCategorizationService',TransactionCategorizationService);
TransactionCategorizationService.$inject=[];
function TransactionCategorizationService(){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
this.categorizeAndAggregate=function(transactions){
if(!transactions||transactions.length===0){
return{categorySpending:[],monthlyTrends:[]};
}
var categoryMap={};
categories.forEach(function(cat){
categoryMap[cat]={category:cat,totalSpent:0,transactionCount:0,percentage:0};
});
var monthMap={};
var totalSpent=0;
transactions.forEach(function(txn){
var cat=txn.category||'Miscellaneous';
if(categoryMap[cat]){
categoryMap[cat].totalSpent+=txn.amount;
categoryMap[cat].transactionCount++;
}
totalSpent+=txn.amount;
var monthKey=new Date(txn.date).toLocaleString('en-US',{month:'short',year:'numeric'});
if(!monthMap[monthKey]){
monthMap[monthKey]=0;
}
monthMap[monthKey]+=txn.amount;
});
var categorySpending=Object.values(categoryMap).map(function(item){
item.percentage=totalSpent>0?(item.totalSpent/totalSpent)*100:0;
return item;
});
var monthlyTrends=Object.keys(monthMap).map(function(month){
return{month:month,totalSpent:monthMap[month]};
});
return{categorySpending:categorySpending,monthlyTrends:monthlyTrends};
};
}
})();