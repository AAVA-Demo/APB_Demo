(function(){
'use strict';
angular.module('spendingInsights').controller('InsightsController',['SpendingAnalyticsService','$scope',function(SpendingAnalyticsService,$scope){
var vm=this;
vm.insights=null;
vm.loading=true;
vm.error=null;
vm.selectedCard=null;
vm.categoryChartData=null;
vm.monthlyChartData=null;
vm.loadInsights=function(){
vm.loading=true;
SpendingAnalyticsService.getInsights('user1',vm.selectedCard).then(function(insights){
vm.insights=insights;
vm.prepareCategoryChart();
vm.prepareMonthlyChart();
vm.loading=false;
},function(error){
vm.error='Failed to load insights';
vm.loading=false;
});
};
vm.prepareCategoryChart=function(){
var labels=[];
var data=[];
var colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
angular.forEach(vm.insights.categorySpending,function(cat){
labels.push(cat.category);
data.push(cat.amount);
});
vm.categoryChartData={labels:labels,datasets:[{data:data,backgroundColor:colors}]};
};
vm.prepareMonthlyChart=function(){
var labels=[];
var data=[];
angular.forEach(vm.insights.monthlyTrends,function(month){
labels.push(month.month);
data.push(month.totalSpend);
});
vm.monthlyChartData={labels:labels,datasets:[{label:'Monthly Spend',data:data,borderColor:'#36A2EB',backgroundColor:'rgba(54,162,235,0.2)',fill:true}]};
};
vm.loadInsights();
}]);
})();