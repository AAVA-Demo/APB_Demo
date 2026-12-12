(function(){
'use strict';
angular.module('creditCard.trends').factory('TransactionAggregationFactory',[function(){
return{
aggregateByMonth:function(transactions){
if(!transactions||transactions.length===0){return[];}
var monthMap={};
transactions.forEach(function(txn){
var date=new Date(txn.date);
var monthKey=date.getFullYear()+'-'+(''+(date.getMonth()+1)).padStart(2,'0');
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpend:0,transactionCount:0,averageTransactionAmount:0};
}
monthMap[monthKey].totalSpend+=txn.amount;
monthMap[monthKey].transactionCount++;
});
var result=Object.keys(monthMap).sort().map(function(key){
var data=monthMap[key];
data.averageTransactionAmount=data.transactionCount>0?(data.totalSpend/data.transactionCount):0;
return data;
});
return result;
}
};
}]);
})();