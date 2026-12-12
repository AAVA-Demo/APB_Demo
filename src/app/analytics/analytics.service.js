(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsService',['TransactionDataFactory','CategorizationService','$q',function(TransactionDataFactory,CategorizationService,$q){
var self=this;
self.getCategorySpending=function(dateRange){
return TransactionDataFactory.getTransactions(dateRange).then(function(transactions){
var validatedTransactions=CategorizationService.validateCategories(transactions);
var categoryMap={};
validatedTransactions.forEach(function(txn){
if(!categoryMap[txn.category]){
categoryMap[txn.category]={category:txn.category,totalAmount:0,transactionCount:0};
}
categoryMap[txn.category].totalAmount+=txn.amount;
categoryMap[txn.category].transactionCount++;
});
var totalSpend=Object.keys(categoryMap).reduce(function(sum,cat){
return sum+categoryMap[cat].totalAmount;
},0);
var categoryArray=Object.keys(categoryMap).map(function(cat){
var data=categoryMap[cat];
data.percentage=(data.totalAmount/totalSpend)*100;
return data;
});
return categoryArray;
});
};
}]);
})();