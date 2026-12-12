(function(){
'use strict';
angular.module('creditCardApp')
.factory('TrendCalculatorFactory',[function(){
return{
calculateMonthlyTrends:function(transactions){
const monthMap={};
transactions.forEach(function(txn){
const date=new Date(txn.date);
const monthKey=date.getFullYear()+'-'+(date.getMonth()+1);
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:[]};
}
monthMap[monthKey].totalSpend+=txn.amount;
});
return Object.values(monthMap).sort(function(a,b){
return a.month.localeCompare(b.month);
});
}
};
}]);
})();