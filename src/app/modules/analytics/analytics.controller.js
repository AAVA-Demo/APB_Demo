(function(){
'use strict';
angular.module('analytics').controller('AnalyticsController',['$scope','DataAggregationService',function($scope,DataAggregationService){
const vm=this;
vm.categoryData=[];
vm.monthlyData=[];
vm.loading=true;
vm.error=null;
vm.chartConfig=null;
vm.trendChartConfig=null;
function loadAnalytics(){
vm.loading=true;
DataAggregationService.getCategoryInsights().then(function(categoryData){
vm.categoryData=categoryData;
vm.chartConfig={
type:'pie',
data:{
labels:categoryData.map(function(c){return c.category;}),
datasets:[{
data:categoryData.map(function(c){return c.totalAmount;}),
backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']
}]
},
options:{
responsive:true,
title:{display:true,text:'Spending by Category'}
}
};
return DataAggregationService.getMonthlyTrends();
}).then(function(monthlyData){
vm.monthlyData=monthlyData;
vm.trendChartConfig={
type:'line',
data:{
labels:monthlyData.map(function(m){return m.month;}),
datasets:[{
label:'Monthly Spend',
data:monthlyData.map(function(m){return m.totalSpend;}),
borderColor:'#36A2EB',
fill:false
}]
},
options:{
responsive:true,
title:{display:true,text:'Monthly Spending Trends'},
scales:{yAxes:[{ticks:{beginAtZero:true}}]}
}
};
vm.loading=false;
vm.error=null;
}).catch(function(error){
vm.error='Failed to load analytics data';
vm.loading=false;
});
}
loadAnalytics();
}]);
})();