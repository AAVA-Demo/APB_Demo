(function(){
'use strict';
angular.module('creditCardApp').service('trendAnalysisService',['transactionCategorizationService',function(transactionCategorizationService){
this.calculateMonthlyTrends=function(transactions){
if(!transactions||!Array.isArray(transactions))return[];
const monthlyData={};
transactions.forEach(txn=>{
if(!txn.transactionDate)return;
const date=new Date(txn.transactionDate);
const monthKey=date.getFullYear()+'-'+String(date.getMonth()+1).padStart(2,'0');
if(!monthlyData[monthKey]){
monthlyData[monthKey]={month:monthKey,totalSpend:0,transactions:[]};
}
monthlyData[monthKey].totalSpend+=txn.amount||0;
monthlyData[monthKey].transactions.push(txn);
});
const trends=Object.keys(monthlyData).sort().map(key=>{
const monthData=monthlyData[key];
const categoryBreakdown=transactionCategorizationService.categorizeTransactions(monthData.transactions);
return{month:monthData.month,totalSpend:monthData.totalSpend,categoryBreakdown};
});
return trends;
};
}]);
})();