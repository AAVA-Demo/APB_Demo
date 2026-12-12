(function(){
'use strict';
angular.module('creditCardApp')
.service('InsightsAnalyticsService',[function(){
const self=this;
const predefinedCategories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
self.categorizeSpending=function(transactions){
const categoryMap={};
predefinedCategories.forEach(function(cat){
categoryMap[cat]={category:cat,totalSpend:0,transactionCount:0,monthlyTrend:[]};
});
transactions.forEach(function(txn){
const cat=txn.category||'Miscellaneous';
if(categoryMap[cat]){
categoryMap[cat].totalSpend+=txn.amount;
categoryMap[cat].transactionCount++;
}
});
const total=Object.values(categoryMap).reduce(function(sum,cat){return sum+cat.totalSpend;},0);
return Object.values(categoryMap).map(function(cat){
cat.averageTransaction=cat.transactionCount>0?(cat.totalSpend/cat.transactionCount).toFixed(2):0;
cat.percentageOfTotal=total>0?(cat.totalSpend/total*100).toFixed(2):0;
return cat;
});
};
}]);
})();