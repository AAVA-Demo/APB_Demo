(function(){
'use strict';
angular.module('spendingAnalytics').directive('spendingChart',['CATEGORIES',function(CATEGORIES){
return{restrict:'E',scope:{data:'=',chartType:'@'},template:'<canvas id="spendingChart" width="400" height="200"></canvas>',link:function(scope,element,attrs){
var ctx=element.find('canvas')[0].getContext('2d');
var chart=null;
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
renderChart(newData);
}
},true);
scope.$watch('chartType',function(){
if(scope.data){
renderChart(scope.data);
}
});
function renderChart(data){
if(chart){
chart.destroy();
}
var labels=data.map(function(item){return item.categoryName||item.month||item.cardNumber;});
var values=data.map(function(item){return item.totalAmount||item.totalSpend;});
var colors=CATEGORIES.map(function(cat){return cat.color;});
var chartConfig={type:scope.chartType==='monthly'?'line':'pie',data:{labels:labels,datasets:[{label:'Spending',data:values,backgroundColor:colors,borderColor:colors,borderWidth:1}]},options:{responsive:true,maintainAspectRatio:false}};
chart=new Chart(ctx,chartConfig);
}
}};
}]);
})();