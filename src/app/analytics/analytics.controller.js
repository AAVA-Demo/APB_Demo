(function(){
'use strict';
angular.module('creditCardApp')
.controller('AnalyticsController',['AnalyticsService','$scope',function(AnalyticsService,$scope){
var vm=this;
vm.categoryData=[];
vm.trendData=[];
vm.cardData=[];
vm.loading=true;
vm.error=null;
vm.activeTab='category';
vm.filters={
startDate:null,
endDate:null,
pageSize:1000
};
vm.init=function(){
vm.loadAnalytics();
};
vm.loadAnalytics=function(){
vm.loading=true;
AnalyticsService.loadAnalyticsData(vm.filters).then(function(data){
vm.categoryData=data.categoryData;
vm.trendData=data.trendData;
vm.cardData=data.cardData;
vm.loading=false;
vm.renderCharts();
},function(error){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
});
};
vm.renderCharts=function(){
if(vm.activeTab==='category'){
vm.renderCategoryChart();
}else if(vm.activeTab==='trend'){
vm.renderTrendChart();
}else if(vm.activeTab==='card'){
vm.renderCardChart();
}
};
vm.renderCategoryChart=function(){
var labels=vm.categoryData.map(function(c){return c.category;});
var data=vm.categoryData.map(function(c){return c.totalSpend;});
vm.categoryChartData={
labels:labels,
datasets:[{label:'Spending by Category',data:data,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]
};
vm.categoryChartOptions={responsive:true,plugins:{legend:{position:'bottom'}}};
};
vm.renderTrendChart=function(){
var labels=vm.trendData.map(function(t){return t.month;});
var data=vm.trendData.map(function(t){return t.totalSpend;});
vm.trendChartData={
labels:labels,
datasets:[{label:'Monthly Spending Trend',data:data,borderColor:'#36A2EB',backgroundColor:'rgba(54,162,235,0.2)',fill:true}]
};
vm.trendChartOptions={responsive:true,plugins:{legend:{position:'top'}}};
};
vm.renderCardChart=function(){
var labels=vm.cardData.map(function(c){return c.cardNumber;});
var data=vm.cardData.map(function(c){return c.totalSpend;});
vm.cardChartData={
labels:labels,
datasets:[{label:'Spending by Card',data:data,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF']}]
};
vm.cardChartOptions={responsive:true,indexAxis:'y',plugins:{legend:{display:false}}};
};
vm.setActiveTab=function(tab){
vm.activeTab=tab;
vm.renderCharts();
};
vm.init();
}]);
})();