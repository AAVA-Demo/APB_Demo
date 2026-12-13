(function(){
'use strict';
angular.module('creditCardApp').service('transactionAggregationService',['categoryClassifierFactory',function(categoryClassifierFactory){
this.aggregateByMonthAndCategory=function(transactions){
if(!transactions||transactions.length===0){
return{monthlyTrends:[],categorySpends:[]};
}
const monthlyMap={};
const categoryMap={};
transactions.forEach(function(txn){
const month=new Date(txn.date).toISOString().substring(0,7);
if(!monthlyMap[month]){
monthlyMap[month]={month:month,totalSpend:0,categoryBreakdown:{}};
}
monthlyMap[month].totalSpend+=txn.amount;
if(!monthlyMap[month].categoryBreakdown[txn.category]){
monthlyMap[month].categoryBreakdown[txn.category]=0;
}
monthlyMap[month].categoryBreakdown[txn.category]+=txn.amount;
if(!categoryMap[txn.category]){
categoryMap[txn.category]={category:txn.category,totalAmount:0,transactionCount:0};
}
categoryMap[txn.category].totalAmount+=txn.amount;
categoryMap[txn.category].transactionCount+=1;
});
const monthlyTrends=Object.values(monthlyMap).sort(function(a,b){
return a.month.localeCompare(b.month);
});
const totalSpend=Object.values(categoryMap).reduce(function(sum,cat){return sum+cat.totalAmount;},0);
const categorySpends=Object.values(categoryMap).map(function(cat){
cat.percentage=totalSpend>0?(cat.totalAmount/totalSpend)*100:0;
return cat;
});
return{monthlyTrends:monthlyTrends,categorySpends:categorySpends};
};
}]);
})();