(function(){
'use strict';
angular.module('spendingAnalytics').directive('trendChart',['$timeout',function($timeout){
return{restrict:'E',scope:{data:'='},template:'<canvas id="trendChart" width="400" height="250"></canvas>',link:function(scope,element,attrs){
var chart=null;
var renderChart=function(){
if(!scope.data||scope.data.length===0){
element.find('canvas').replaceWith('<p class="text-center">No data available</p>');
return;
}
var canvas=element.find('canvas')[0];
if(!canvas)return;
var ctx=canvas.getContext('2d');
var labels=scope.data.map(function(d){return d.month;});
var amounts=scope.data.map(function(d){return d.totalSpend;});
if(chart){
chart.destroy();
}
chart=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:amounts,borderColor:'#36A2EB',backgroundColor:'rgba(54,162,235,0.2)',fill:true}]},options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true,callback:function(value){return'$'+value;}}}]}}});
};
scope.$on('analytics:dataUpdated',function(event,data){
$timeout(function(){
renderChart();
},100);
});
scope.$watch('data',function(newVal,oldVal){
if(newVal){
$timeout(function(){
renderChart();
},100);
}
});
}};
}]);
})();