(function(){
'use strict';
angular.module('spendingAnalyticsModule').service('SpendingAnalyticsService',['TransactionApiFactory','TransactionCategorizationService','$q',function(TransactionApiFactory,TransactionCategorizationService,$q){
this.getSpendingData=function(dateRange){
return TransactionApiFactory.getMonthlyTransactions().then(function(transactions){
const categorized=transactions.map(function(txn){
return Object.assign({},txn,{category:TransactionCategorizationService.categorize(txn)});
});
const categoryMap={};
categorized.forEach(function(txn){
if(!categoryMap[txn.category]){
categoryMap[txn.category]={categoryName:txn.category,totalAmount:0,transactionCount:0};
}
categoryMap[txn.category].totalAmount+=txn.amount;
categoryMap[txn.category].transactionCount++;
});
const categorySpends=Object.values(categoryMap);
const total=categorySpends.reduce(function(sum,item){return sum+item.totalAmount;},0);
categorySpends.forEach(function(item){
item.percentage=total>0?(item.totalAmount/total*100):0;
});
const monthlyMap={};
categorized.forEach(function(txn){
const date=new Date(txn.transactionDate);
const key=date.getFullYear()+'-'+(date.getMonth()+1);
if(!monthlyMap[key]){
monthlyMap[key]={month:date.toLocaleString('default',{month:'short'}),year:date.getFullYear(),totalSpend:0};
}
monthlyMap[key].totalSpend+=txn.amount;
});
const monthlySpends=Object.values(monthlyMap);
return{categorySpends:categorySpends,monthlySpends:monthlySpends};
});
};
}]);
})();