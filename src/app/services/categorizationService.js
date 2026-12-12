(function(){
'use strict';
angular.module('creditCardApp').service('CategorizationService',[function(){
var self=this;
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
self.categorizeTransactions=function(transactions){
var categorized={};
categories.forEach(function(cat){
categorized[cat]={category:cat,totalAmount:0,transactionCount:0,percentage:0};
});
var totalSpend=0;
transactions.forEach(function(txn){
if(categorized[txn.category]){
categorized[txn.category].totalAmount+=txn.amount;
categorized[txn.category].transactionCount++;
totalSpend+=txn.amount;
}
});
for(var cat in categorized){
if(totalSpend>0){
categorized[cat].percentage=(categorized[cat].totalAmount/totalSpend*100).toFixed(2);
}
}
return Object.values(categorized);
};
self.getCategories=function(){
return categories;
};
}]);
})();