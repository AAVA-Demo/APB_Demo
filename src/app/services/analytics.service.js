(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsService',[function(){
var self=this;
self.aggregateByCategory=function(transactions){
var categoryMap=new Map();
var total=0;
transactions.forEach(function(txn){
var cat=txn.category||'Miscellaneous';
if(!categoryMap.has(cat)){
categoryMap.set(cat,{category:cat,totalAmount:0,transactionCount:0});
}
var catData=categoryMap.get(cat);
catData.totalAmount+=txn.amount;
catData.transactionCount++;
total+=txn.amount;
});
var result=[];
categoryMap.forEach(function(value){
value.percentage=(value.totalAmount/total*100).toFixed(2);
result.push(value);
});
return result;
};
}]);
})();