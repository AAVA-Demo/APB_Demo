(function(){
'use strict';
angular.module('analytics').service('CategoryService',[function(){
const self=this;
const categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
self.categorizeTransactions=function(transactions){
const breakdown={};
categories.forEach(function(cat){
breakdown[cat]={categoryName:cat,totalAmount:0,transactionCount:0,percentage:0};
});
const totalSpend=transactions.reduce(function(sum,txn){return sum+txn.amount;},0);
transactions.forEach(function(txn){
if(breakdown[txn.category]){
breakdown[txn.category].totalAmount+=txn.amount;
breakdown[txn.category].transactionCount++;
}
});
Object.keys(breakdown).forEach(function(cat){
if(totalSpend>0){
breakdown[cat].percentage=((breakdown[cat].totalAmount/totalSpend)*100).toFixed(2);
}
});
return breakdown;
};
self.getCategories=function(){
return categories;
};
}]);
})();