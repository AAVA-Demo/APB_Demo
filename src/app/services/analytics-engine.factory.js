(function(){
'use strict';
angular.module('creditCardApp').factory('AnalyticsEngineFactory',[function(){
return{
aggregateByCategory:function(transactions){
var categoryMap={};
var total=0;
angular.forEach(transactions,function(txn){
var cat=txn.category||'Miscellaneous';
if(!categoryMap[cat]){
categoryMap[cat]={category:cat,totalSpent:0,transactionCount:0};
}
categoryMap[cat].totalSpent+=txn.amount;
categoryMap[cat].transactionCount++;
total+=txn.amount;
});
var result=[];
angular.forEach(categoryMap,function(val){
val.percentage=total>0?(val.totalSpent/total*100).toFixed(2):0;
result.push(val);
});
return result;
},
aggregateByMonth:function(transactions){
var monthMap={};
angular.forEach(transactions,function(txn){
var date=new Date(txn.date);
var monthKey=date.getFullYear()+'-'+(date.getMonth()+1<10?'0':'')+(date.getMonth()+1);
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpent:0};
}
monthMap[monthKey].totalSpent+=txn.amount;
});
var result=[];
angular.forEach(monthMap,function(val){
result.push(val);
});
result.sort(function(a,b){
return a.month<b.month?-1:1;
});
return result;
}
};
}]);
})();