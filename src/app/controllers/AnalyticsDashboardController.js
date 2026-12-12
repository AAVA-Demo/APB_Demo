(function(){
'use strict';
angular.module('creditCardApp').controller('AnalyticsDashboardController',['$scope','AnalyticsService','TransactionApiFactory',function($scope,AnalyticsService,TransactionApiFactory){
var vm=this;
vm.analyticsData=null;
vm.loading=true;
vm.error=null;
vm.selectedCardId=null;
vm.dateRange={from:new Date(new Date().setFullYear(new Date().getFullYear()-1)).toISOString().split('T')[0],to:new Date().toISOString().split('T')[0]};
vm.chartConfigs={
monthlyTrends:{type:'line',data:{labels:[],datasets:[{label:'Monthly Spend',data:[],borderColor:'#007bff',backgroundColor:'rgba(0,123,255,0.1)',fill:true}]},options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true,callback:function(value){return '$'+value.toLocaleString();}}}]}}},
cardWise:{type:'bar',data:{labels:[],datasets:[{label:'Card-wise Spend',data:[],backgroundColor:'#28a745'}]},options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true,callback:function(value){return '$'+value.toLocaleString();}}}]}}},
categoryWise:{type:'pie',data:{labels:[],datasets:[{data:[],backgroundColor:['#ff6384','#36a2eb','#ffce56','#4bc0c0','#9966ff','#ff9f40','#c9cbcf','#7cb342','#8e24aa']}]},options:{responsive:true,maintainAspectRatio:false}}
};
vm.updateFilter=function(){
loadAnalytics();
};
function loadAnalytics(){
vm.loading=true;
vm.error=null;
var cardIds=vm.selectedCardId?[vm.selectedCardId]:null;
TransactionApiFactory.getTransactions(vm.dateRange,cardIds).then(function(transactions){
AnalyticsService.processTransactions(transactions).then(function(analytics){
vm.analyticsData=analytics;
vm.chartConfigs.monthlyTrends.data.labels=analytics.monthlyTrends.map(function(m){return m.month;});
vm.chartConfigs.monthlyTrends.data.datasets[0].data=analytics.monthlyTrends.map(function(m){return m.totalSpend;});
vm.chartConfigs.cardWise.data.labels=analytics.cardWiseSpend.map(function(c){return c.cardId;});
vm.chartConfigs.cardWise.data.datasets[0].data=analytics.cardWiseSpend.map(function(c){return c.totalSpend;});
vm.chartConfigs.categoryWise.data.labels=analytics.categoryWiseSpend.map(function(c){return c.category;});
vm.chartConfigs.categoryWise.data.datasets[0].data=analytics.categoryWiseSpend.map(function(c){return c.totalSpend;});
vm.loading=false;
},function(error){
vm.error='Failed to process analytics data.';
vm.loading=false;
});
},function(error){
vm.error='Failed to load transaction data.';
vm.loading=false;
});
}
loadAnalytics();
}]);
})();