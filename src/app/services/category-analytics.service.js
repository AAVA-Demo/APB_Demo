(function(){
'use strict';
angular.module('creditCardApp').service('CategoryAnalyticsService',['TransactionDataFactory','CategorizationService','$q',function(TransactionDataFactory,CategorizationService,$q){
var self=this;
this.getCategorySpending=function(filters){
var dateRange={start:filters.startDate,end:filters.endDate};
return TransactionDataFactory.fetchTransactions(dateRange,null).then(function(transactions){
var categoryMap={};
var total=0;
transactions.forEach(function(txn){
if(filters.selectedCategories&&filters.selectedCategories.length>0){
if(filters.selectedCategories.indexOf(txn.category)===-1){return;}
}
if(!CategorizationService.isValidCategory(txn.category)){return;}
if(!categoryMap[txn.category]){
categoryMap[txn.category]={category:txn.category,totalAmount:0,transactionCount:0,percentage:0};
}
categoryMap[txn.category].totalAmount+=txn.amount;
categoryMap[txn.category].transactionCount++;
total+=txn.amount;
});
var result=Object.values(categoryMap);
result.forEach(function(cat){
cat.percentage=total>0?(cat.totalAmount/total*100).toFixed(2):0;
});
if(filters.sortBy==='amount'){
result.sort(function(a,b){return b.totalAmount-a.totalAmount;});
}else{
result.sort(function(a,b){return a.category.localeCompare(b.category);});
}
return result;
});
};
}]);
})();