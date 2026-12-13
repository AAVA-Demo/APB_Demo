(function(){
'use strict';
angular.module('cardManagementModule')
.controller('CardDetailsController',['$scope','CardService','$routeParams',function($scope,CardService,$routeParams){
var vm=this;
vm.loading=true;
vm.cardDetails=null;
vm.spendTrend=[];
vm.chartData=null;
vm.init=function(){
var cardId=$routeParams.cardId;
CardService.getCardDetails(cardId).then(function(data){
vm.cardDetails=data.card;
vm.spendTrend=data.trend;
vm.prepareChart();
vm.loading=false;
});
};
vm.prepareChart=function(){
var labels=vm.spendTrend.map(function(t){return t.month;});
var data=vm.spendTrend.map(function(t){return t.totalSpend;});
vm.chartData={
labels:labels,
datasets:[{label:'Monthly Spend',data:data,borderColor:'rgb(75,192,192)',fill:false}]
};
vm.renderChart();
};
vm.renderChart=function(){
var ctx=document.getElementById('trendChart');
if(ctx){
new Chart(ctx,{type:'line',data:vm.chartData,options:{responsive:true}});
}
};
vm.init();
}]);
})();