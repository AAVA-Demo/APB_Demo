(function(){
'use strict';
angular.module('creditCard.categoryAnalysis').factory('CategorizationFactory',[function(){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
return{
aggregateByCategory:function(transactions){
if(!transactions||transactions.length===0){
return categories.map(function(cat){return{category:cat,totalAmount:0,transactionCount:0,percentage:0,transactions:[]};});
}
var categoryMap={};
categories.forEach(function(cat){categoryMap[cat]={category:cat,totalAmount:0,transactionCount:0,transactions:[]};});
var total=0;
transactions.forEach(function(txn){
var cat=txn.category||'Miscellaneous';
if(categoryMap[cat]){
categoryMap[cat].totalAmount+=txn.amount;
categoryMap[cat].transactionCount++;
categoryMap[cat].transactions.push(txn);
total+=txn.amount;
}
});
var result=categories.map(function(cat){
var data=categoryMap[cat];
data.percentage=total>0?(data.totalAmount/total*100):0;
return data;
});
return result;
}
};
}]);
})();