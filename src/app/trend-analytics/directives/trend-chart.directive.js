(function(){
'use strict';
angular.module('trendAnalyticsModule').directive('trendChart',['$timeout',function($timeout){
return{
restrict:'E',
scope:{chartData:'='},
template:'<canvas id="trendChart"></canvas>',
link:function(scope,element,attrs){
var chart=null;
var canvas=element.find('canvas')[0];
var ctx=canvas.getContext('2d');
function renderChart(data){
if(chart){chart.destroy();}
if(!data||!data.labels||data.labels.length===0){return;}
chart=new Chart(ctx,{
type:'line',
data:data,
options:{
responsive:true,
maintainAspectRatio:false,
scales:{yAxes:[{ticks:{beginAtZero:true,callback:function(value){return '₹'+value;}}}]},
tooltips:{callbacks:{label:function(tooltipItem,data){
var label=data.datasets[tooltipItem.datasetIndex].label||'';
return label+': ₹'+tooltipItem.yLabel.toLocaleString();}}}
}
});
}
scope.$watch('chartData',function(newData){
if(newData){
$timeout(function(){renderChart(newData);},100);
}
},true);
scope.$on('$destroy',function(){
if(chart){chart.destroy();}
});
}
};
}]);
})();