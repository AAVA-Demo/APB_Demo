(function(){
'use strict';
angular.module('spendingAnalytics').controller('AnalyticsController',['$scope','AnalyticsService',function($scope,AnalyticsService){
var vm=this;
vm.categoryChartData=null;
vm.monthlyChartData=null;
vm.cardChartData=null;
vm.loading=false;
vm.error=null;
vm.loadAnalytics=function(){
vm.loading=true;
vm.error=null;
AnalyticsService.getSpendingAnalytics().then(function(data){
vm.prepareCategoryChart(data.categoryData);
vm.prepareMonthlyChart(data.monthlyData);
vm.prepareCardChart(data.cardData);
vm.loading=false;
},function(error){
vm.error='Failed to load analytics data';
vm.loading=false;
});
};
vm.prepareCategoryChart=function(categoryData){
var labels=categoryData.map(function(item){return item.category;});
var data=categoryData.map(function(item){return item.totalAmount;});
vm.categoryChartData={labels:labels,datasets:[{label:'Spending by Category',data:data,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]};
};
vm.prepareMonthlyChart=function(monthlyData){
var labels=monthlyData.map(function(item){return item.year+'-'+item.month;});
var data=monthlyData.map(function(item){return item.totalSpend;});
vm.monthlyChartData={labels:labels,datasets:[{label:'Monthly Spending Trend',data:data,borderColor:'#36A2EB',backgroundColor:'rgba(54,162,235,0.2)',fill:true}]};
};
vm.prepareCardChart=function(cardData){
var labels=cardData.map(function(item){return item.cardName;});
var data=cardData.map(function(item){return item.totalSpend;});
vm.cardChartData={labels:labels,datasets:[{label:'Spending by Card',data:data,backgroundColor:'#4BC0C0'}]};
};
vm.loadAnalytics();
}]);
})();