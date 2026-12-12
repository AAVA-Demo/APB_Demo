(function(){
'use strict';
angular.module('creditCardApp').controller('CategoryAnalyticsController',['$scope','$filter','TransactionApiFactory','AnalyticsEngineService',function($scope,$filter,TransactionApiFactory,AnalyticsEngineService){
var vm=this;
vm.transactions=[];
vm.breakdown=null;
vm.selectedCategory=null;
vm.loading=true;
vm.dateRange={from:new Date(new Date().setDate(new Date().getDate()-30)),to:new Date()};
vm.loadAnalytics=function(){
vm.loading=true;
TransactionApiFactory.getTransactions(vm.dateRange).then(function(data){
vm.transactions=data;
AnalyticsEngineService.analyzeByCategory(data).then(function(breakdown){
vm.breakdown=breakdown;
vm.loading=false;
vm.renderChart();
});
},function(error){
vm.loading=false;
});
};
vm.filterByCategory=function(category){
vm.selectedCategory=category;
vm.renderChart();
};
vm.renderChart=function(){
var ctx=document.getElementById('categoryAnalyticsChart');
if(ctx&&window.Chart&&vm.breakdown){
var filteredData=vm.selectedCategory?vm.breakdown.categories.filter(function(c){return c.category===vm.selectedCategory;}):vm.breakdown.categories;
var labels=filteredData.map(function(c){return c.category;});
var data=filteredData.map(function(c){return c.totalSpend;});
if(vm.chart){
vm.chart.destroy();
}
vm.chart=new Chart(ctx,{type:'bar',data:{labels:labels,datasets:[{label:'Spending',data:data,backgroundColor:'#36A2EB'}]},options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}});
}
};
vm.loadAnalytics();
$scope.$on('$destroy',function(){
if(vm.chart){
vm.chart.destroy();
}
});
}]);
})();