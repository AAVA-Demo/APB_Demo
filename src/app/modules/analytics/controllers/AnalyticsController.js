(function(){
'use strict';
angular.module('creditCardApp')
.controller('AnalyticsController',['$scope','$filter','TransactionCategorizationService',function($scope,$filter,TransactionCategorizationService){
var vm=this;
vm.categorySpend=[];
vm.monthlyTrends=[];
vm.loading=true;
vm.error=null;
vm.chartDataCategory=null;
vm.chartDataMonthly=null;
function loadAnalytics(){
vm.loading=true;
TransactionCategorizationService.getCategorizedSpending().then(function(data){
vm.categorySpend=data.categorySpend||[];
vm.monthlyTrends=data.monthlyTrends||[];
vm.loading=false;
vm.error=null;
prepareChartData();
},function(err){
vm.error='Failed to load analytics data';
vm.loading=false;
});
}
function prepareChartData(){
var labels=vm.categorySpend.map(function(c){return c.category;});
var data=vm.categorySpend.map(function(c){return c.totalSpend;});
vm.chartDataCategory={labels:labels,datasets:[{label:'Spending by Category',data:data,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]};
var monthLabels=vm.monthlyTrends.map(function(m){return m.month+' '+m.year;});
var monthData=vm.monthlyTrends.map(function(m){return m.totalSpend;});
vm.chartDataMonthly={labels:monthLabels,datasets:[{label:'Monthly Spend Trend',data:monthData,borderColor:'#007bff',backgroundColor:'rgba(0,123,255,0.1)',fill:true}]};
}
loadAnalytics();
}]);
})();