(function(){
'use strict';
angular.module('creditCard.analytics').factory('SpendingAnalyticsFactory',[function(){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
return{
processCategorySpending:function(transactions){
if(!transactions||transactions.length===0){
return categories.map(function(cat){return{category:cat,totalAmount:0,transactionCount:0,percentage:0};});
}
var categoryMap={};
categories.forEach(function(cat){categoryMap[cat]={category:cat,totalAmount:0,transactionCount:0};});
var total=0;
transactions.forEach(function(txn){
var cat=txn.category||'Miscellaneous';
if(categoryMap[cat]){
categoryMap[cat].totalAmount+=txn.amount;
categoryMap[cat].transactionCount++;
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