(function(){
'use strict';
angular.module('creditCardApp').factory('CategoryFactory',function(){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var factory={};
factory.getCategories=function(){
return categories;
};
factory.categorizeTransactions=function(transactions){
var categoryMap={};
angular.forEach(categories,function(cat){
categoryMap[cat]={categoryName:cat,amount:0,percentage:0,transactionCount:0};
});
var totalAmount=0;
angular.forEach(transactions,function(txn){
var cat=txn.category||'Miscellaneous';
if(!categoryMap[cat]){
cat='Miscellaneous';
}
categoryMap[cat].amount+=txn.amount||0;
categoryMap[cat].transactionCount++;
totalAmount+=txn.amount||0;
});
var categorySpending=[];
angular.forEach(categoryMap,function(val){
val.percentage=totalAmount>0?((val.amount/totalAmount)*100).toFixed(2):0;
categorySpending.push(val);
});
return{categorySpending:categorySpending,transactions:transactions};
};
return factory;
});
})();