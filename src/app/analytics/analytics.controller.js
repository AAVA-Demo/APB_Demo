(function(){
'use strict';
angular.module('spendingAnalytics').controller('AnalyticsController',['AnalyticsService','$scope','$filter',function(AnalyticsService,$scope,$filter){
var vm=this;
vm.analyticsData=null;
vm.monthlyChartConfig=null;
vm.categoryChartConfig=null;
vm.loading=true;
vm.error=null;
vm.selectedCategory=null;
function loadAnalytics(){
AnalyticsService.getAnalyticsData().then(function(data){
vm.analyticsData=data;
prepareCharts(data);
vm.loading=false;$scope.$apply();},function(error){
vm.error='Failed to load analytics data';
vm.loading=false;$scope.$apply();});}
function prepareCharts(data){
vm.monthlyChartConfig={type:'line',data:{labels:data.monthlyTrend.map(function(m){return m.month;}),datasets:[{label:'Monthly Spend',data:data.monthlyTrend.map(function(m){return m.totalSpend;}),borderColor:'#007bff',backgroundColor:'rgba(0,123,255,0.1)',fill:true}]},options:{responsive:true,maintainAspectRatio:false,animation:{duration:750},scales:{yAxes:[{ticks:{beginAtZero:true,callback:function(value){return'$'+value;}}}]}}};
vm.categoryChartConfig={type:'bar',data:{labels:data.categoryWiseSpend.map(function(c){return c.category;}),datasets:[{label:'Category Spend',data:data.categoryWiseSpend.map(function(c){return c.amount;}),backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:{responsive:true,maintainAspectRatio:false,animation:{duration:750},scales:{yAxes:[{ticks:{beginAtZero:true,callback:function(value){return'$'+value;}}}]}}};}
vm.filterByCategory=function(category){
vm.selectedCategory=category;};
loadAnalytics();
}]);
})();