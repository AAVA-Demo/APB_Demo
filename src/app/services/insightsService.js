(function(){
'use strict';
angular.module('creditCardApp')
.service('insightsService',['transactionFactory','categoryService','$q',function(transactionFactory,categoryService,$q){
var self=this;
var cachedInsights=null;
self.generateInsights=function(){
if(cachedInsights){
return $q.resolve(cachedInsights);
}
return transactionFactory.getTransactions().then(function(transactions){
var categorized=categoryService.assignCategories(transactions);
var categoryBreakdown={};
var monthlyTrends={};
var totalSpending=0;
angular.forEach(categorized,function(txn){
if(!categoryBreakdown[txn.category]){
categoryBreakdown[txn.category]=0;
}
categoryBreakdown[txn.category]+=txn.amount;
totalSpending+=txn.amount;
var month=new Date(txn.transactionDate).toISOString().substring(0,7);
if(!monthlyTrends[month]){
monthlyTrends[month]=0;
}
monthlyTrends[month]+=txn.amount;
});
var topCategories=Object.keys(categoryBreakdown).sort(function(a,b){
return categoryBreakdown[b]-categoryBreakdown[a];
}).slice(0,5);
var monthlyArray=Object.keys(monthlyTrends).sort().map(function(month){
return{month:month,spend:monthlyTrends[month]};
});
cachedInsights={
categoryBreakdown:categoryBreakdown,
monthlyTrends:monthlyArray,
topCategories:topCategories,
totalSpending:totalSpending
};
return cachedInsights;
});
};
}]);
})();