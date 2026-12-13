(function(){
'use strict';
angular.module('spendingAnalytics').directive('spendingChart',['$timeout',function($timeout){
return{
restrict:'E',
scope:{chartData:'=',chartType:'@',onClick:'&'},
template:'<canvas id="chart-{{$id}}" width="400" height="300"></canvas>',
link:function(scope,element,attrs){
var chart=null;
function renderChart(){
if(chart){
chart.destroy();
}
var canvas=element.find('canvas')[0];
var ctx=canvas.getContext('2d');
if(scope.chartType==='pie'){
var labels=scope.chartData.map(function(item){return item.category;});
var data=scope.chartData.map(function(item){return item.amount;});
var colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
chart=new Chart(ctx,{
type:'pie',
data:{
labels:labels,
datasets:[{data:data,backgroundColor:colors}]
},
options:{
responsive:true,
onClick:function(evt,item){
if(item.length>0){
var index=item[0]._index;
var category=scope.chartData[index];
scope.$apply(function(){
scope.onClick({category:category});
});
}
}
}
});
}else if(scope.chartType==='line'){
var labels=scope.chartData.map(function(item){return item.month;});
var data=scope.chartData.map(function(item){return item.totalSpend;});
chart=new Chart(ctx,{
type:'line',
data:{
labels:labels,
datasets:[{label:'Monthly Spend',data:data,borderColor:'#36A2EB',fill:false}]
},
options:{responsive:true}
});
}
}
scope.$watch('chartData',function(newVal){
if(newVal&&newVal.length>0){
$timeout(renderChart,100);
}
},true);
}
};
}]);
})();