(function(){
'use strict';
angular.module('creditCardApp').service('TransactionProcessingService',['CategoryClassificationService',function(CategoryClassificationService){
this.processTransactions=function(transactions){
const categorySpend={};
const monthlyTrends={};
let totalSpend=0;
transactions.forEach(txn=>{
const category=CategoryClassificationService.classifyTransaction(txn);
txn.category=category;
if(!categorySpend[category]){
categorySpend[category]={category:category,totalSpend:0,transactionCount:0,percentage:0};
}
categorySpend[category].totalSpend+=txn.amount;
categorySpend[category].transactionCount++;
totalSpend+=txn.amount;
const monthKey=this._getMonthKey(txn.transactionDate);
if(!monthlyTrends[monthKey]){
monthlyTrends[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:{}};
}
monthlyTrends[monthKey].totalSpend+=txn.amount;
if(!monthlyTrends[monthKey].categoryBreakdown[category]){
monthlyTrends[monthKey].categoryBreakdown[category]=0;
}
monthlyTrends[monthKey].categoryBreakdown[category]+=txn.amount;
});
Object.values(categorySpend).forEach(cat=>{
cat.percentage=totalSpend>0?((cat.totalSpend/totalSpend)*100).toFixed(2):0;
});
const categoryArray=Object.values(categorySpend);
const trendArray=Object.values(monthlyTrends).sort((a,b)=>a.month.localeCompare(b.month));
return{categorySpend:categoryArray,monthlyTrends:trendArray};
};
this._getMonthKey=function(date){
const d=new Date(date);
const year=d.getFullYear();
const month=String(d.getMonth()+1).padStart(2,'0');
return`${year}-${month}`;
};
}]);
TransactionProcessingService.$inject=['CategoryClassificationService'];
})();