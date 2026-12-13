(function(){
'use strict';
angular.module('spendingAnalyticsModule').factory('AnalyticsEngine',['CategorizationService',function(CategorizationService){
const factory={};
factory.aggregate=function(transactions){
const categoryMap={};
const monthlyMap={};
let totalSpend=0;
const categories=CategorizationService.getCategories();
categories.forEach(function(cat){
categoryMap[cat]=0;
});
transactions.forEach(function(txn){
const cat=txn.category||'Miscellaneous';
if(categoryMap[cat]!==undefined){
categoryMap[cat]+=txn.amount;
}else{
categoryMap['Miscellaneous']+=txn.amount;
}
totalSpend+=txn.amount;
const monthKey=new Date(txn.date).toISOString().substring(0,7);
if(!monthlyMap[monthKey]){
monthlyMap[monthKey]=0;
}
monthlyMap[monthKey]+=txn.amount;
});
const categoryBreakdown=[];
for(const cat in categoryMap){
if(categoryMap.hasOwnProperty(cat)){
const total=categoryMap[cat];
const percentage=totalSpend>0?(total/totalSpend)*100:0;
categoryBreakdown.push({category:cat,total:total,percentage:percentage.toFixed(2)});
}
}
const monthlyTrends=[];
for(const month in monthlyMap){
if(monthlyMap.hasOwnProperty(month)){
monthlyTrends.push({month:month,total:monthlyMap[month]});
}
}
monthlyTrends.sort(function(a,b){
return a.month.localeCompare(b.month);
});
return{
categoryBreakdown:categoryBreakdown,
monthlyTrends:monthlyTrends,
totalSpend:totalSpend,
transactionCount:transactions.length
};
};
return factory;
}]);
})();