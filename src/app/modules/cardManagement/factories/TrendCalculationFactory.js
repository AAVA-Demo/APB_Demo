(function(){
'use strict';
angular.module('cardManagement.module').factory('TrendCalculationFactory',[function(){
var factory={calculateTrends:calculateTrends};
return factory;
function calculateTrends(transactions){
var monthMap=new Map();
transactions.forEach(function(txn){
var date=new Date(txn.date);
var monthKey=date.getFullYear()+'-'+String(date.getMonth()+1).padStart(2,'0');
if(!monthMap.has(monthKey)){
monthMap.set(monthKey,0);
}
monthMap.set(monthKey,monthMap.get(monthKey)+txn.amount);
});
var trends=[];
monthMap.forEach(function(spend,month){
trends.push({month:month,spend:spend});
});
trends.sort(function(a,b){return a.month.localeCompare(b.month);});
return trends;
}
}]);
})();