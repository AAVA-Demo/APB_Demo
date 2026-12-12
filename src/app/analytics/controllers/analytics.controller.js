(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsController',['AnalyticsService','AuthService','$scope',function(AnalyticsService,AuthService,$scope){
var vm=this;
vm.loading=true;
vm.error=null;
vm.monthlyTrendData=null;
vm.cardWiseData=null;
vm.categoryData=null;
vm.dateRange={
startDate:new Date(new Date().setFullYear(new Date().getFullYear()-1)).toISOString().split('T')[0],
endDate:new Date().toISOString().split('T')[0]
};
var userId=AuthService.getUserId();
vm.loadAnalytics=function(){
vm.loading=true;
vm.error=null;
AnalyticsService.getAnalyticsData(userId,vm.dateRange).then(function(data){
vm.prepareMonthlyTrendChart(data.monthlyTrends);
vm.prepareCardWiseChart(data.cardWiseSpends);
vm.prepareCategoryChart(data.overallCategorySpends);
vm.loading=false;
},function(error){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
});
};
vm.prepareMonthlyTrendChart=function(monthlyTrends){
var labels=monthlyTrends.map(function(trend){return trend.month;});
var data=monthlyTrends.map(function(trend){return trend.totalSpend;});
vm.monthlyTrendData={
labels:labels,
datasets:[{label:'Monthly Spend',data:data,borderColor:'#337ab7',backgroundColor:'rgba(51,122,183,0.2)',fill:true}],
options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}
};
};
vm.prepareCardWiseChart=function(cardWiseSpends){
var labels=cardWiseSpends.map(function(card){return card.cardName;});
var data=cardWiseSpends.map(function(card){return card.totalSpend;});
vm.cardWiseData={
labels:labels,
datasets:[{label:'Card-Wise Spend',data:data,backgroundColor:['#5cb85c','#f0ad4e','#d9534f','#5bc0de','#337ab7']}],
options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}
};
};
vm.prepareCategoryChart=function(categorySpends){
var labels=categorySpends.map(function(cat){return cat.category;});
var data=categorySpends.map(function(cat){return cat.amount;});
var colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
vm.categoryData={
labels:labels,
datasets:[{label:'Category-Wise Spend',data:data,backgroundColor:colors}],
options:{responsive:true,maintainAspectRatio:false}
};
};
vm.applyDateRange=function(){
vm.loadAnalytics();
};
vm.loadAnalytics();
}]);
})();