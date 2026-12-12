(function(){
'use strict';
angular.module('analytics').directive('spendingChart',['$timeout',function($timeout){
return{
restrict:'E',
scope:{chartData:'=',chartType:'@',onDrilldown:'&'},
template:'<canvas id="{{canvasId}}" width="400" height="200"></canvas>',
link:function(scope,element,attrs){
scope.canvasId='chart_'+Math.random().toString(36).substr(2,9);
var chart=null;
scope.$watch('chartData',function(newData){
if(newData){
$timeout(function(){
var ctx=document.getElementById(scope.canvasId);
if(!ctx)return;
if(chart){
chart.destroy();
}
var config={
type:scope.chartType||'pie',
data:{
labels:newData.labels,
datasets:[{
data:newData.data,
backgroundColor:newData.colors||['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40']
}]
},
options:{
responsive:true,
maintainAspectRatio:false,
onClick:function(evt,item){
if(item.length>0&&scope.onDrilldown){
var index=item[0]._index;
var label=newData.labels[index];
scope.onDrilldown({category:label});
scope.$apply();
}
}
}
};
chart=new Chart(ctx,config);
},100);
}
});
}
};
}]);
})();