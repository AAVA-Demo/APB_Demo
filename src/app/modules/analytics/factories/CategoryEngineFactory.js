(function(){
'use strict';
angular.module('analytics.module').factory('CategoryEngineFactory',[function(){
var factory={aggregateByCategory:aggregateByCategory};
return factory;
function aggregateByCategory(transactions){
var categoryMap=new Map();
var total=transactions.reduce(function(sum,txn){return sum+txn.amount;},0);
transactions.forEach(function(txn){
if(!categoryMap.has(txn.category)){
categoryMap.set(txn.category,{category:txn.category,totalAmount:0,transactionCount:0});
}
var cat=categoryMap.get(txn.category);
cat.totalAmount+=txn.amount;
cat.transactionCount+=1;
});
var categoryData=[];
categoryMap.forEach(function(cat){
cat.percentage=total>0?(cat.totalAmount/total)*100:0;
categoryData.push(cat);
});
return categoryData;
}
}]);
})();