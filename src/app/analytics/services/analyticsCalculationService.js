(function(){
'use strict';
angular.module('analyticsModule').service('AnalyticsCalculationService',[function(){
var self=this;
self.calculateCategorySpend=function(transactions){
var categoryMap=new Map();
transactions.forEach(function(txn){
var category=txn.category||'Miscellaneous';
var amount=txn.amount||0;
if(categoryMap.has(category)){
categoryMap.set(category,categoryMap.get(category)+amount);
}else{
categoryMap.set(category,amount);
}
});
var result=[];
categoryMap.forEach(function(totalSpend,category){
result.push({category:category,totalSpend:totalSpend});
});
return result;
};
self.calculateMonthlyTrend=function(transactions){
var monthMap=new Map();
transactions.forEach(function(txn){
if(!txn.transactionDate)return;
var month=txn.transactionDate.slice(0,7);
var amount=txn.amount||0;
if(monthMap.has(month)){
monthMap.set(month,monthMap.get(month)+amount);
}else{
monthMap.set(month,amount);
}
});
var result=[];
monthMap.forEach(function(totalSpend,month){
result.push({month:month,totalSpend:totalSpend});
});
return result.sort(function(a,b){return a.month.localeCompare(b.month);});
};
}]);
})();