(function(){
'use strict';
angular.module('spendingAnalytics').service('TrendAnalyzerService',function(){
const self=this;
self.computeTrends=function(categorizedData){
const monthlyMap={};
categorizedData.categorySpending.forEach(function(cat){
const month='Current';
const year=new Date().getFullYear();
const key=month+'_'+year;
if(!monthlyMap[key]){
monthlyMap[key]={month:month,year:year,totalSpend:0,categoryBreakdown:[]};
}
monthlyMap[key].totalSpend+=cat.totalAmount;
monthlyMap[key].categoryBreakdown.push(cat);
});
return Object.keys(monthlyMap).map(function(key){return monthlyMap[key];});
};
});
})();