(function(){
'use strict';
angular.module('app.analytics').directive('spendingChart',['$window',function($window){
return{
restrict:'E',
scope:{data:'=',chartType:'@',title:'@'},
template:'<div><h4>{{title}}</h4><canvas id="{{canvasId}}"></canvas></div>',
link:function(scope,element,attrs){
scope.canvasId='chart-'+Math.random().toString(36).substr(2,9);
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
var canvas=document.getElementById(scope.canvasId);
if(!canvas){
setTimeout(function(){renderChart();},100);
return;
}
renderChart();
}
});
function renderChart(){
var canvas=document.getElementById(scope.canvasId);
if(!canvas)return;
var ctx=canvas.getContext('2d');
var labels=[];
var dataValues=[];
if(scope.chartType==='category'){
scope.data.forEach(function(item){
labels.push(item.category);
dataValues.push(item.amount);
});
}else if(scope.chartType==='monthly'){
scope.data.forEach(function(item){
labels.push(item.month);
dataValues.push(item.totalSpend);
});
}else if(scope.chartType==='card'){
scope.data.forEach(function(item){
labels.push(item.cardName);
dataValues.push(item.totalSpend);
});
}
var chartConfig={type:scope.chartType==='category'?'pie':'bar',data:{labels:labels,datasets:[{label:scope.title,data:dataValues,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:{responsive:true,maintainAspectRatio:false}};
new Chart(ctx,chartConfig);
}
}
};
}]);
})();