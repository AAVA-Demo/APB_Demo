(function(){
'use strict';
angular.module('creditCardApp').factory('CategorizationFactory',[function(){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
return{
categorizeTransactions:function(transactions){
var categoryMap={};
categories.forEach(function(cat){
categoryMap[cat]={category:cat,totalAmount:0,transactionCount:0,percentage:0};
});
var totalSpend=0;
transactions.forEach(function(txn){
var cat=txn.category||'Miscellaneous';
if(!categoryMap[cat]){
cat='Miscellaneous';
}
categoryMap[cat].totalAmount+=txn.amount;
categoryMap[cat].transactionCount++;
totalSpend+=txn.amount;
});
var categorySpend=[];
categories.forEach(function(cat){
var data=categoryMap[cat];
data.percentage=totalSpend>0?(data.totalAmount/totalSpend*100):0;
categorySpend.push(data);
});
return{
categorySpend:categorySpend,
transactions:transactions
};
}
};
}]);
})();