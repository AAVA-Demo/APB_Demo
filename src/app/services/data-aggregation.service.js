(function(){
'use strict';
angular.module('creditCardApp').service('DataAggregationService',['TransactionDataFactory',function(TransactionDataFactory){
const self=this;
const CATEGORIES=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
self.getCategoryInsights=function(dateRange){
return TransactionDataFactory.fetchTransactions(dateRange).then(function(transactions){
const categoryMap=new Map();
CATEGORIES.forEach(function(cat){
categoryMap.set(cat,{category:cat,totalAmount:0,transactionCount:0,percentage:0});
});
let totalSpend=0;
transactions.forEach(function(txn){
if(categoryMap.has(txn.category)){
const catData=categoryMap.get(txn.category);
catData.totalAmount+=txn.amount;
catData.transactionCount++;
totalSpend+=txn.amount;
}
});
categoryMap.forEach(function(catData){
if(totalSpend>0){
catData.percentage=(catData.totalAmount/totalSpend*100).toFixed(2);
}
});
return Array.from(categoryMap.values());
}).catch(function(error){
console.error('Error aggregating category insights:',error);
throw error;
});
};
self.getMonthlyTrends=function(months){
return TransactionDataFactory.fetchTransactions().then(function(transactions){
const monthMap=new Map();
transactions.forEach(function(txn){
const monthKey=txn.date.substring(0,7);
if(!monthMap.has(monthKey)){
monthMap.set(monthKey,{month:monthKey,totalSpend:0,categoryBreakdown:[]});
}
const monthData=monthMap.get(monthKey);
monthData.totalSpend+=txn.amount;
});
return Array.from(monthMap.values()).sort(function(a,b){
return a.month.localeCompare(b.month);
});
}).catch(function(error){
console.error('Error aggregating monthly trends:',error);
throw error;
});
};
}]);
})();