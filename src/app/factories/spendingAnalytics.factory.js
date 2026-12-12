(function(){
'use strict';
angular.module('spendingAnalytics').factory('SpendingAnalyticsFactory',[function(){
return{
computeCategorySpending:function(transactions){
var categoryMap=new Map();
var total=0;
transactions.forEach(function(txn){
if(!categoryMap.has(txn.category)){
categoryMap.set(txn.category,{totalAmount:0,transactionCount:0});
}
var cat=categoryMap.get(txn.category);
cat.totalAmount+=txn.amount;
cat.transactionCount+=1;
total+=txn.amount;
});
var result=[];
categoryMap.forEach(function(value,key){
result.push({
category:key,
totalAmount:value.totalAmount,
percentage:total>0?(value.totalAmount/total)*100:0,
transactionCount:value.transactionCount
});
});
return result;
},
computeMonthlyTrends:function(transactions){
var monthMap=new Map();
transactions.forEach(function(txn){
var month=txn.date.slice(0,7);
if(!monthMap.has(month)){
monthMap.set(month,0);
}
monthMap.set(month,monthMap.get(month)+txn.amount);
});
var result=[];
monthMap.forEach(function(totalSpend,month){
result.push({month:month,totalSpend:totalSpend});
});
result.sort(function(a,b){return a.month.localeCompare(b.month);});
return result;
}
};
}]);
})();