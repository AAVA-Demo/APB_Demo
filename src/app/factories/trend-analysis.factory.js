(function(){
'use strict';
angular.module('creditCardApp').factory('TrendAnalysisFactory',function(){
return{
aggregateByCategory:function(transactions){
if(!transactions||!transactions.length){
return[];
}
var categoryMap={};
var totalSpend=0;
transactions.forEach(function(txn){
var cat=txn.category||'Miscellaneous';
if(!categoryMap[cat]){
categoryMap[cat]={category:cat,totalAmount:0,transactionCount:0};
}
categoryMap[cat].totalAmount+=txn.amount;
categoryMap[cat].transactionCount++;
totalSpend+=txn.amount;
});
var result=Object.keys(categoryMap).map(function(key){
var item=categoryMap[key];
item.percentage=totalSpend>0?(item.totalAmount/totalSpend)*100:0;
return item;
});
return result.sort(function(a,b){return b.totalAmount-a.totalAmount;});
},
calculateMonthlyTrends:function(transactions){
if(!transactions||!transactions.length){
return[];
}
var monthMap={};
transactions.forEach(function(txn){
var date=new Date(txn.transactionDate);
var monthKey=date.getFullYear()+'-'+(''+(date.getMonth()+1)).padStart(2,'0');
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:[]};
}
monthMap[monthKey].totalSpend+=txn.amount;
});
var result=Object.keys(monthMap).map(function(key){
return monthMap[key];
});
return result.sort(function(a,b){return a.month.localeCompare(b.month);});
}
};
});
})();