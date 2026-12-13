(function(){
'use strict';
angular.module('creditCard.analytics').controller('AnalyticsController',['$scope','AnalyticsService','CategoryService',function($scope,AnalyticsService,CategoryService){
var vm=this;
vm.analyticsData=null;
vm.loading=true;
vm.error=null;
vm.categoryChartData=null;
vm.cardChartData=null;
vm.trendChartData=null;
function loadAnalytics(){
vm.loading=true;
vm.error=null;
AnalyticsService.getSpendingAnalytics().then(function(data){
vm.analyticsData=data;
vm.categoryChartData=prepareCategoryChart(data.categorySpending);
vm.cardChartData=prepareCardChart(data.cardWiseSpending);
vm.trendChartData=prepareTrendChart(data.monthlyTrends);
vm.loading=false;
},function(error){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
});
}
function prepareCategoryChart(categories){
var labels=[];
var data=[];
var colors=[];
angular.forEach(categories,function(cat){
labels.push(cat.categoryName);
data.push(cat.totalAmount);
colors.push(CategoryService.getCategoryColor(cat.categoryName));
});
return{labels:labels,datasets:[{data:data,backgroundColor:colors}],options:{responsive:true,maintainAspectRatio:true,legend:{position:'bottom'}}};
}
function prepareCardChart(cards){
var labels=[];
var data=[];
angular.forEach(cards,function(card){
labels.push(card.cardName);
data.push(card.totalSpend);
});
return{labels:labels,datasets:[{label:'Card-wise Spending',data:data,backgroundColor:'#36A2EB'}],options:{responsive:true,maintainAspectRatio:true,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}};
}
function prepareTrendChart(trends){
var labels=[];
var data=[];
angular.forEach(trends,function(trend){
labels.push(trend.month);
data.push(trend.totalSpend);
});
return{labels:labels,datasets:[{label:'Monthly Spend Trend',data:data,borderColor:'#FF6384',fill:false}],options:{responsive:true,maintainAspectRatio:true,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}};
}
loadAnalytics();
}]);
})();