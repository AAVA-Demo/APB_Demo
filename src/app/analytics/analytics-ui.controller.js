(function(){
'use strict';
angular.module('creditCardApp').controller('AnalyticsUIController',['DashboardService','CategoryClassificationService','$scope','$timeout',function(DashboardService,CategoryClassificationService,$scope,$timeout){
var vm=this;
vm.categoryInsights=[];
vm.monthlyTrends=[];
vm.loading=true;
vm.error=null;
vm.selectedCategory=null;
vm.categories=CategoryClassificationService.getCategories();
vm.categoryChartData=null;
vm.trendChartData=null;
function loadAnalytics(){
DashboardService.getSpendingInsights().then(function(data){
vm.categoryInsights=data.categoryInsights;
vm.monthlyTrends=data.monthlyTrends;
vm.loading=false;
$timeout(function(){
renderCategoryChart();
renderTrendChart();
},100);
},function(err){
vm.error='Failed to load analytics';
vm.loading=false;
});
}
loadAnalytics();
function renderCategoryChart(){
var ctx=document.getElementById('categoryChart');
if(!ctx)return;
var labels=vm.categoryInsights.map(function(c){return c.category;});
var data=vm.categoryInsights.map(function(c){return c.totalSpend;});
var colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
new Chart(ctx,{
type:'pie',
data:{
labels:labels,
datasets:[{
data:data,
backgroundColor:colors
}]
},
options:{
responsive:true,
maintainAspectRatio:false,
legend:{position:'bottom'},
onClick:function(evt,item){
if(item.length>0){
var idx=item[0]._index;
vm.selectedCategory=vm.categoryInsights[idx].category;
$scope.$apply();
}
}
}
});
}
function renderTrendChart(){
var ctx=document.getElementById('trendChart');
if(!ctx)return;
var labels=vm.monthlyTrends.map(function(m){return m.month;});
var data=vm.monthlyTrends.map(function(m){return m.totalSpend;});
new Chart(ctx,{
type:'line',
data:{
labels:labels,
datasets:[{
label:'Monthly Spend',
data:data,
backgroundColor:'rgba(54,162,235,0.2)',
borderColor:'rgba(54,162,235,1)',
borderWidth:2,
fill:true
}]
},
options:{
responsive:true,
maintainAspectRatio:false,
scales:{
yAxes:[{ticks:{beginAtZero:true}}]
}
}
});
}
vm.filterByCategory=function(category){
vm.selectedCategory=category;
};
vm.clearFilter=function(){
vm.selectedCategory=null;
};
vm.getFilteredInsights=function(){
if(!vm.selectedCategory)return vm.categoryInsights;
return vm.categoryInsights.filter(function(c){return c.category===vm.selectedCategory;});
};
}]);
})();