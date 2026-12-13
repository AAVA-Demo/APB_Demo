(function(){
'use strict';
angular.module('app.analytics').controller('AnalyticsController',['SpendingAnalyticsService','$scope',function(SpendingAnalyticsService,$scope){
var vm=this;
vm.analytics=null;
vm.loading=true;
vm.error=null;
vm.timeRange={startDate:new Date(new Date().setMonth(new Date().getMonth()-3)),endDate:new Date()};
vm.init=function(){
vm.loading=true;
SpendingAnalyticsService.getAnalytics(vm.timeRange).then(function(analytics){
vm.analytics=analytics;
vm.loading=false;
vm.renderCharts();
},function(error){
vm.error='Failed to load analytics data';
vm.loading=false;
});
};
vm.renderCharts=function(){
if(!vm.analytics)return;
vm.renderMonthlyTrends();
vm.renderCardWiseSpend();
vm.renderCategoryWiseSpend();
};
vm.renderMonthlyTrends=function(){
var ctx=document.getElementById('monthlyTrendsChart');
if(!ctx)return;
var labels=vm.analytics.monthlyTrends.map(function(m){return m.month;});
var data=vm.analytics.monthlyTrends.map(function(m){return m.totalSpend;});
if(vm.monthlyChart){
vm.monthlyChart.destroy();
}
vm.monthlyChart=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:data,borderColor:'#007bff',backgroundColor:'rgba(0,123,255,0.1)',borderWidth:2}]},options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}});
};
vm.renderCardWiseSpend=function(){
var ctx=document.getElementById('cardWiseChart');
if(!ctx)return;
var labels=vm.analytics.cardWiseSpend.map(function(c){return c.cardName;});
var data=vm.analytics.cardWiseSpend.map(function(c){return c.totalSpend;});
if(vm.cardChart){
vm.cardChart.destroy();
}
vm.cardChart=new Chart(ctx,{type:'bar',data:{labels:labels,datasets:[{label:'Card-wise Spend',data:data,backgroundColor:['#007bff','#28a745','#ffc107']}]},options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}});
};
vm.renderCategoryWiseSpend=function(){
var ctx=document.getElementById('categoryWiseChart');
if(!ctx)return;
var labels=vm.analytics.categoryWiseSpend.map(function(c){return c.category;});
var data=vm.analytics.categoryWiseSpend.map(function(c){return c.amount;});
if(vm.categoryChart){
vm.categoryChart.destroy();
}
vm.categoryChart=new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:data,backgroundColor:['#007bff','#28a745','#ffc107','#dc3545','#6f42c1','#fd7e14','#20c997','#17a2b8','#6c757d']}]},options:{responsive:true,maintainAspectRatio:false}});
};
vm.init();
}]);
})();