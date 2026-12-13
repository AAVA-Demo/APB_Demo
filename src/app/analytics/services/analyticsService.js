(function(){
'use strict';
angular.module('creditCardApp').factory('analyticsService',['$filter',function($filter){
const CATEGORIES=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
return{
aggregateByCategory:function(transactions){
if(!transactions||transactions.length===0){
return[];
}
const categoryTotals={};
CATEGORIES.forEach(function(cat){
categoryTotals[cat]=0;
});
transactions.forEach(function(txn){
if(categoryTotals.hasOwnProperty(txn.category)){
categoryTotals[txn.category]+=txn.amount;
}
});
const totalSpend=Object.values(categoryTotals).reduce(function(sum,val){return sum+val;},0);
const breakdown=Object.keys(categoryTotals).map(function(cat){
return{
category:cat,
amount:categoryTotals[cat],
percentage:totalSpend>0?((categoryTotals[cat]/totalSpend)*100).toFixed(2):0
};
});
return $filter('orderBy')(breakdown,'-amount');
},
calculateMonthlyTrends:function(transactions){
if(!transactions||transactions.length===0){
return[];
}
const monthlyTotals={};
transactions.forEach(function(txn){
const monthKey=$filter('date')(txn.transactionDate,'MMM yyyy');
if(!monthlyTotals[monthKey]){
monthlyTotals[monthKey]=0;
}
monthlyTotals[monthKey]+=txn.amount;
});
const trends=Object.keys(monthlyTotals).map(function(month){
return{month:month,totalSpend:monthlyTotals[month]};
});
return trends;
}
};
}]);
})();