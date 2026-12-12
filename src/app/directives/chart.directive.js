(function(){
'use strict';
angular.module('creditCardApp').directive('chartDirective',['$timeout',function($timeout){
return{
restrict:'E',
scope:{chartData:'=',chartType:'@',chartLabel:'@'},
template:'<canvas id="{{chartId}}" width="400" height="200"></canvas>',
link:function(scope,element,attrs){
scope.chartId='chart_'+Math.random().toString(36).substr(2,9);
$timeout(function(){
const canvas=document.getElementById(scope.chartId);
if(!canvas)return;
const ctx=canvas.getContext('2d');
let labels=[];
let data=[];
if(scope.chartType==='line'){
labels=scope.chartData.map(function(item){return item.month;});
data=scope.chartData.map(function(item){return item.totalSpend;});
}else if(scope.chartType==='pie'){
labels=scope.chartData.map(function(item){return item.category;});
data=scope.chartData.map(function(item){return item.amount;});
}
const chartConfig={type:scope.chartType,data:{labels:labels,datasets:[{label:scope.chartLabel||'Data',data:data,backgroundColor:scope.chartType==='pie'?['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']:'rgba(54,162,235,0.2)',borderColor:scope.chartType==='pie'?'#fff':'rgba(54,162,235,1)',borderWidth:1}]},options:{responsive:true,maintainAspectRatio:false}};
new Chart(ctx,chartConfig);
},100);
}
};
}]);
})();