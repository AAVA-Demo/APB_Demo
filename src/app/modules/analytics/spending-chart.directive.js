(function(){
'use strict';
angular.module('creditCard.analytics').directive('spendingChart',[spendingChart]);
function spendingChart(){
return{
restrict:'E',
scope:{
data:'=',
labels:'=',
colors:'='
},
template:'<canvas id="spending-chart" class="chart chart-pie"></canvas>',
link:function(scope,element,attrs){
var canvas=element.find('canvas')[0];
var ctx=canvas.getContext('2d');
var chart=null;
scope.$watchGroup(['data','labels'],function(newVals){
if(newVals[0]&&newVals[1]){
if(chart){
chart.destroy();
}
chart=new Chart(ctx,{
type:'pie',
data:{
labels:scope.labels,
datasets:[{
data:scope.data,
backgroundColor:scope.colors||['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']
}]
},
options:{
responsive:true,
maintainAspectRatio:true,
legend:{display:true,position:'bottom'}
}
});
}
});
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}
};
}
})();