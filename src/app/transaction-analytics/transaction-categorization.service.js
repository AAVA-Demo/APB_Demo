(function(){
'use strict';
angular.module('creditCardApp').service('TransactionCategorizationService',['TransactionDataFactory','$q',function(TransactionDataFactory,$q){
var self=this;
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
self.categorizeAndAnalyze=function(dateRange){
return TransactionDataFactory.getTransactions(dateRange).then(function(transactions){
var categoryMap={};
categories.forEach(function(cat,idx){
categoryMap[cat]={category:cat,totalSpend:0,transactionCount:0,percentage:0,color:colors[idx]};
});
transactions.forEach(function(txn){
if(!categoryMap[txn.category]){
txn.category='Miscellaneous';
}
categoryMap[txn.category].totalSpend+=txn.amount;
categoryMap[txn.category].transactionCount++;
});
var totalSpend=Object.keys(categoryMap).reduce(function(sum,cat){
return sum+categoryMap[cat].totalSpend;
},0);
var insights=Object.keys(categoryMap).map(function(cat){
var data=categoryMap[cat];
data.percentage=(data.totalSpend/totalSpend)*100;
return data;
});
return{insights:insights,transactions:transactions};
});
};
}]);
})();