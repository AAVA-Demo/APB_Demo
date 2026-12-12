(function(){
'use strict';
angular.module('app.analytics').factory('CategoryAggregatorFactory',[function(){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
return{
aggregateByCategory:function(transactions){
var categoryMap={};
categories.forEach(function(cat){
categoryMap[cat]={category:cat,totalAmount:0,transactionCount:0,percentage:0};
});
var totalAmount=0;
transactions.forEach(function(txn){
if(categoryMap[txn.category]){
categoryMap[txn.category].totalAmount+=txn.amount;
categoryMap[txn.category].transactionCount++;
totalAmount+=txn.amount;
}
});
var result=[];
categories.forEach(function(cat){
var catData=categoryMap[cat];
catData.percentage=totalAmount>0?((catData.totalAmount/totalAmount)*100).toFixed(2):0;
result.push(catData);
});
return result;
}
};
}]);
})();