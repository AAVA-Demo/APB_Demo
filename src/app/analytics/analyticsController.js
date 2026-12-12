(function(){
'use strict';
angular.module('creditCardApp').controller('AnalyticsController',['$scope','$filter','TransactionDataService','CategorizationService',function($scope,$filter,TransactionDataService,CategorizationService){
var vm=this;
vm.transactions=[];
vm.categorizedData=[];
vm.selectedCategory=null;
vm.loading=true;
vm.dateRange={from:new Date(new Date().setDate(new Date().getDate()-30)),to:new Date()};
vm.loadAnalytics=function(){
vm.loading=true;
TransactionDataService.getTransactions(vm.dateRange).then(function(data){
vm.transactions=data;
vm.categorizedData=CategorizationService.categorizeTransactions(data);
vm.loading=false;
vm.renderChart();
},function(error){
vm.loading=false;
});
};
vm.filterByCategory=function(category){
vm.selectedCategory=category;
vm.renderChart();
};
vm.renderChart=function(){
var ctx=document.getElementById('categoryChart');
if(ctx&&window.Chart){
var filteredData=vm.selectedCategory?vm.categorizedData.filter(function(c){return c.category===vm.selectedCategory;}):vm.categorizedData;
var labels=filteredData.map(function(c){return c.category;});
var data=filteredData.map(function(c){return c.totalAmount;});
if(vm.chart){
vm.chart.destroy();
}
vm.chart=new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:data,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:{responsive:true,maintainAspectRatio:false}});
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