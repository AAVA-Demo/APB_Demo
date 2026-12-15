(function(){
'use strict';
angular.module('spendingAnalytics').controller('AnalyticsController',['$scope','$filter','AnalyticsService',function($scope,$filter,AnalyticsService){
var vm=this;
vm.analytics=null;
vm.loading=true;
vm.error=null;
vm.selectedCategory=null;
vm.filteredTransactions=[];
vm.loadAnalytics=function(){
vm.loading=true;
vm.error=null;
AnalyticsService.loadAnalytics().then(function(data){
vm.analytics=data;
vm.loading=false;
vm.renderCharts();
},function(error){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
});
};
vm.renderCharts=function(){
if(vm.analytics&&vm.analytics.categorySpending){
vm.renderCategoryChart();
}
if(vm.analytics&&vm.analytics.monthlyTrends){
vm.renderTrendChart();
}
};
vm.renderCategoryChart=function(){
var ctx=document.getElementById('categoryChart');
if(!ctx)return;
var labels=vm.analytics.categorySpending.map(function(c){return c.category;});
var data=vm.analytics.categorySpending.map(function(c){return c.totalAmount;});
var colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
if(vm.categoryChartInstance){
vm.categoryChartInstance.destroy();
}
vm.categoryChartInstance=new Chart(ctx,{
type:'pie',
data:{
labels:labels,
datasets:[{data:data,backgroundColor:colors}]
},
options:{
responsive:true,
maintainAspectRatio:false,
onClick:function(evt,item){
if(item.length>0){
var index=item[0]._index;
var category=labels[index];
vm.onCategoryClick(category);
$scope.$apply();
}
}
}
});
};
vm.renderTrendChart=function(){
var ctx=document.getElementById('trendChart');
if(!ctx)return;
var labels=vm.analytics.monthlyTrends.map(function(m){return m.month;});
var data=vm.analytics.monthlyTrends.map(function(m){return m.totalSpend;});
if(vm.trendChartInstance){
vm.trendChartInstance.destroy();
}
vm.trendChartInstance=new Chart(ctx,{
type:'line',
data:{
labels:labels,
datasets:[{
label:'Monthly Spend',
data:data,
borderColor:'#36A2EB',
backgroundColor:'rgba(54,162,235,0.2)',
fill:true
}]
},
options:{
responsive:true,
maintainAspectRatio:false,
scales:{yAxes:[{ticks:{beginAtZero:true}}]}
}
});
};
vm.onCategoryClick=function(category){
vm.selectedCategory=category;
};
vm.clearCategoryFilter=function(){
vm.selectedCategory=null;
};
vm.loadAnalytics();
$scope.$on('$destroy',function(){
if(vm.categoryChartInstance){
vm.categoryChartInstance.destroy();
}
if(vm.trendChartInstance){
vm.trendChartInstance.destroy();
}
});
}]);
})();