(function(){
'use strict';
angular.module('analyticsModule').directive('trendChart',function(){
return{
restrict:'E',
scope:{chartData:'='},
template:'<canvas id="trendChart" width="400" height="200"></canvas>',
link:function(scope,element,attrs){
var ctx=element.find('canvas')[0].getContext('2d');
var chart=null;
scope.$watch('chartData',function(newData){
if(!newData)return;
if(chart){chart.destroy();}
chart=new Chart(ctx,{type:'line',data:{labels:newData.labels,datasets:[{label:'Monthly Spend',data:newData.data,borderColor:'#3498db',backgroundColor:'rgba(52,152,219,0.2)',fill:true}]},options:{responsive:true,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}});
});
scope.$on('$destroy',function(){if(chart){chart.destroy();}});
}
};
});
})();