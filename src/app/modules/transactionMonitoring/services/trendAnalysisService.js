(function(){
'use strict';
angular.module('transactionMonitoring').service('TrendAnalysisService',[function(){
const self=this;
self.calculateMonthlyTrends=function(transactions){
if(!transactions||!transactions.length){return[];}
const monthMap={};
transactions.forEach(function(txn){
const date=new Date(txn.transactionDate);
const monthKey=date.getFullYear()+'-'+(''+(date.getMonth()+1)).padStart(2,'0');
if(!monthMap[monthKey]){monthMap[monthKey]={month:monthKey,totalSpend:0,transactionCount:0};}
if(txn.transactionType==='debit'){monthMap[monthKey].totalSpend+=txn.amount||0;}
monthMap[monthKey].transactionCount++;
});
const trends=Object.values(monthMap).sort(function(a,b){return a.month.localeCompare(b.month);});
return trends;
};
}]);
})();