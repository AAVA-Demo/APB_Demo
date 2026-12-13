(function(){
'use strict';
angular.module('creditCardApp')
.factory('analyticsEngine',[function(){
var CATEGORIES=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
return{
aggregateByCategory:function(transactions){
if(!transactions||!Array.isArray(transactions)){
return[];
}
var categoryMap={};
CATEGORIES.forEach(function(cat){
categoryMap[cat]={category:cat,totalAmount:0,transactionCount:0,percentage:0};
});
var totalSpend=0;
transactions.forEach(function(txn){
var cat=txn.category||'Miscellaneous';
if(categoryMap[cat]){
categoryMap[cat].totalAmount+=txn.amount;
categoryMap[cat].transactionCount++;
totalSpend+=txn.amount;
}
});
var result=Object.values(categoryMap);
result.forEach(function(item){
item.percentage=totalSpend>0?(item.totalAmount/totalSpend*100).toFixed(2):0;
});
return result;
},
calculateMonthlyTrends:function(transactions){
if(!transactions||!Array.isArray(transactions)){
return[];
}
var monthMap={};
transactions.forEach(function(txn){
var date=new Date(txn.date);
var monthKey=date.getFullYear()+'-'+(date.getMonth()+1).toString().padStart(2,'0');
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpend:0,transactionCount:0};
}
monthMap[monthKey].totalSpend+=txn.amount;
monthMap[monthKey].transactionCount++;
});
var trends=Object.values(monthMap).sort(function(a,b){
return a.month.localeCompare(b.month);
});
return trends;
}
};
}]);
})();