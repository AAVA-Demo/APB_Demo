(function(){
'use strict';
angular.module('spendingAnalytics').directive('lineChart',['$timeout',function($timeout){
return{
restrict:'E',
scope:{data:'='},
template:'<canvas id="lineChart" width="400" height="200"></canvas>',
link:function(scope,element){
var chart=null;
function renderChart(){
if(chart){
chart.destroy();
}
var canvas=element.find('canvas')[0];
var ctx=canvas.getContext('2d');
var labels=scope.data.map(function(item){return item.month+' '+item.year;});
var values=scope.data.map(function(item){return item.totalSpend;});
chart=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:values,borderColor:'#007bff',backgroundColor:'rgba(0,123,255,0.1)',fill:true}]},options:{responsive:true,maintainAspectRatio:true,scales:{yAxes:[{ticks:{beginAtZero:true,callback:function(value){return'$'+value;}}}]}}});
}
scope.$watch('data',function(newVal){
if(newVal&&newVal.length>0){
$timeout(renderChart,100);
}
},true);
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}
};
}]);
})();