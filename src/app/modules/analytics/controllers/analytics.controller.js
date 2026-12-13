(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsController',['$scope','AnalyticsEngineService',function($scope,AnalyticsEngineService){
var vm=this;
vm.analyticsData={};
vm.loading=true;
vm.error=null;
vm.selectedCategory=null;
vm.chartConfigs={};
function loadAnalytics(filters){
vm.loading=true;
AnalyticsEngineService.getSpendingAnalytics(filters).then(function(data){
vm.analyticsData=data;
$scope.analyticsData=data;
vm.chartConfigs=buildChartConfigs(data);
vm.loading=false;
},function(error){
vm.error='Failed to load analytics';
vm.loading=false;
});
}
function buildChartConfigs(data){
var categoryLabels=data.categorySpend.map(function(c){return c.category;});
var categoryData=data.categorySpend.map(function(c){return c.amount;});
var monthLabels=data.monthlyTrend.map(function(m){return m.month;});
var monthData=data.monthlyTrend.map(function(m){return m.totalSpend;});
var cardLabels=data.cardWiseSpend.map(function(c){return c.cardName;});
var cardData=data.cardWiseSpend.map(function(c){return c.totalSpend;});
return{
categoryChart:{type:'pie',labels:categoryLabels,datasets:[{data:categoryData,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}],options:{responsive:true,maintainAspectRatio:false}},
monthlyChart:{type:'bar',labels:monthLabels,datasets:[{label:'Monthly Spend',data:monthData,backgroundColor:'#36A2EB'}],options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}},
cardChart:{type:'bar',labels:cardLabels,datasets:[{label:'Card-wise Spend',data:cardData,backgroundColor:'#FF6384'}],options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}}
};
}
vm.applyFilter=function(category){
vm.selectedCategory=category;
loadAnalytics(category?{category:category}:null);
};
loadAnalytics();
}]);
})();